#!/usr/bin/env bash
set -euo pipefail

# ====== 基本設定 ======
APP_NAME="nuxt-app"
DEFAULT_NODE_VERSION="22.13.1"
DIST_DIR="dist"  # ← 常に dist を同期

# ====== ユーティリティ ======
log()  { printf "\033[1;34m[INFO]\033[0m %s\n" "$*"; }
warn() { printf "\033[1;33m[WARN]\033[0m %s\n" "$*"; }
err()  { printf "\033[1;31m[ERR ]\033[0m %s\n" "$*" >&2; }

need_cmd() {
  command -v "$1" >/dev/null 2>&1 || { err "コマンドが見つかりません: $1"; exit 1; }
}

prompt() {
  # $1: 変数名  $2: 表示名  $3: デフォルト(任意)  $4: secretなら"secret"
  local var="$1" label="$2" def="${3-}" secret="${4-}"
  local input=""
  if [[ "${secret}" == "secret" ]]; then
    read -r -s -p "${label}${def:+ [${def}]}: " input; echo
  else
    read -r -p "${label}${def:+ [${def}]}: " input
  fi
  input="${input:-$def}"
  if [[ -z "${input}" ]]; then err "${label} は必須です"; exit 1; fi
  export "${var}"="${input}"
}

confirm() {
  local q="${1:-続行しますか？}" ans="n"
  read -r -p "${q} [y/N]: " ans
  [[ "${ans}" == "y" || "${ans}" == "Y" ]]
}

# ====== 引数 / 環境読込 ======
ENVIRONMENT="${1-}"                  # production / stg など
NONINTERACTIVE="${NONINTERACTIVE-}"  # "1" なら非対話
DEBUG="${DEBUG-}"                    # "1" でロード結果を表示

# .env.deploy があればそのまま読み込む（bash 形式の KEY=VALUE）
if [[ -f ".env.deploy" ]]; then
  log ".env.deploy を読み込みます"
  set -a
  # shellcheck disable=SC1091
  source ./.env.deploy
  set +a
fi

if [[ -z "${ENVIRONMENT}" ]]; then
  if [[ -n "${NONINTERACTIVE:-}" ]]; then
    err "ENVIRONMENT 引数が必要です（例: ./deploy.sh production）"; exit 1;
  fi
  prompt ENVIRONMENT "デプロイ環境 (production/stg など)"
fi

# ====== 前提チェック ======
need_cmd node
need_cmd pnpm
need_cmd aws

# Node バージョン確認（任意: 違っても続行）
NODE_VER="$(node -v 2>/dev/null || true)"
if [[ -n "${NODE_VER}" && "${NODE_VER#v}" != "${DEFAULT_NODE_VERSION}" ]]; then
  warn "Node.js 推奨 ${DEFAULT_NODE_VERSION}（現在 ${NODE_VER}）"
fi

# ====== 環境変数収集（未設定なら対話） ======
AWS_REGION="${AWS_REGION-}"
AWS_S3_BUCKET="${AWS_S3_BUCKET-}"
AWS_CLOUDFRONT_DISTRIBUTION_ID="${AWS_CLOUDFRONT_DISTRIBUTION_ID-}"
AWS_ACCESS_KEY_ID="${AWS_ACCESS_KEY_ID-}"
AWS_SECRET_ACCESS_KEY="${AWS_SECRET_ACCESS_KEY-}"
AWS_SESSION_TOKEN="${AWS_SESSION_TOKEN-}"  # IAMユーザーの場合は通常不要

if [[ "${DEBUG}" == "1" ]]; then
  log "Loaded ENV (DEBUG):"
  printf "  AWS_REGION=%s\n" "${AWS_REGION-}"
  printf "  AWS_S3_BUCKET=%s\n" "${AWS_S3_BUCKET-}"
  printf "  AWS_CLOUDFRONT_DISTRIBUTION_ID=%s\n" "${AWS_CLOUDFRONT_DISTRIBUTION_ID-}"
  printf "  AWS_ACCESS_KEY_ID=%s\n" "${AWS_ACCESS_KEY_ID-:+(set)}"
  printf "  AWS_SECRET_ACCESS_KEY=%s\n" "${AWS_SECRET_ACCESS_KEY-:+(set)}"
  printf "  AWS_SESSION_TOKEN=%s\n" "${AWS_SESSION_TOKEN-:+(set)}"
fi

if [[ -z "${NONINTERACTIVE:-}" ]]; then
  [[ -z "${AWS_REGION}" ]] && prompt AWS_REGION "AWS リージョン" "ap-northeast-1"
  [[ -z "${AWS_S3_BUCKET}" ]] && prompt AWS_S3_BUCKET "S3 バケット名 (s3:// は不要)"
  [[ -z "${AWS_CLOUDFRONT_DISTRIBUTION_ID}" ]] && prompt AWS_CLOUDFRONT_DISTRIBUTION_ID "CloudFront Distribution ID"
  # キーが未設定ならプロンプト
  if [[ -z "${AWS_ACCESS_KEY_ID}" ]]; then
    prompt AWS_ACCESS_KEY_ID "AWS_ACCESS_KEY_ID" "" "secret"
  fi
  if [[ -z "${AWS_SECRET_ACCESS_KEY}" ]]; then
    prompt AWS_SECRET_ACCESS_KEY "AWS_SECRET_ACCESS_KEY" "" "secret"
  fi
  # セッショントークンは必要な場合のみ
  if [[ -z "${AWS_SESSION_TOKEN:-}" ]]; then
    read -r -p "AWS_SESSION_TOKEN（ある場合のみ入力）: " AWS_SESSION_TOKEN || true
    export AWS_SESSION_TOKEN="${AWS_SESSION_TOKEN:-}"
  fi
fi

# ====== ビルド ======
log "依存パッケージをインストール（pnpm）"
pnpm install --frozen-lockfile

log "静的テスト（lint）を実行"
pnpm run lint

log "ユニットテストを実行"
pnpm run test

log "Nuxt SSG を実行"
pnpm run generate

# dist の存在確認（なければ失敗）
if [[ ! -d "${DIST_DIR}" ]]; then
  err "出力ディレクトリ \"${DIST_DIR}\" が見つかりません。pnpm run generate の設定を確認してください。"
  exit 1
fi
log "配信元ディレクトリ: ${DIST_DIR}"

# ====== 最終確認 ======
if [[ -z "${NONINTERACTIVE:-}" ]]; then
  echo
  log "デプロイ内容の確認:"
  echo "  Environment     : ${ENVIRONMENT}"
  echo "  AWS_REGION      : ${AWS_REGION}"
  echo "  S3 Bucket       : s3://${AWS_S3_BUCKET}"
  echo "  CloudFront Dist : ${AWS_CLOUDFRONT_DISTRIBUTION_ID}"
  echo "  Upload From     : ${DIST_DIR}"
  confirm "上記の内容で S3 同期 & CloudFront 無効化を実行しますか？" || { err "中止しました。"; exit 1; }
fi

# ====== デプロイ ======
export AWS_DEFAULT_REGION="${AWS_REGION}"

log "S3 へ同期（削除含む）"
aws s3 sync "${DIST_DIR}" "s3://${AWS_S3_BUCKET}" --delete

log "CloudFront キャッシュ無効化を作成"
INVALIDATION_ID="$(aws cloudfront create-invalidation \
  --distribution-id "${AWS_CLOUDFRONT_DISTRIBUTION_ID}" \
  --paths '/*' \
  --query 'Invalidation.Id' \
  --output text)"

log "Invalidation 作成: ${INVALIDATION_ID}"
log "完了しました ✅"
