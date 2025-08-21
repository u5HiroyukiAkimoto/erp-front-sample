# デプロイ手順（対話モード）

本書は、GitHub Actions を使わず **ローカルから直接実行**するデプロイスクリプト `deploy.sh` の使い方を説明します。
対話モードでは、実行時に必要な値（S3 バケット名、CloudFront ID など）を**対話的に入力**できます。
※ 本プロジェクトは **出力先を `dist/` 固定**でデプロイします。

## 前提条件

* Node.js `22.13.1`（推奨）
* `pnpm` がインストール済み
* AWS CLI v2 がインストール済み & 実行環境で利用可能
* `deploy.sh` がプロジェクト直下に存在し、実行権限が付与されていること

  ```bash
  chmod +x ./deploy.sh
  ```

## 使い方（対話モード）

### 1) 実行コマンド

```bash
./deploy.sh production
```

### 2) 入力プロンプトの流れ

起動すると、未設定の項目のみ順に聞かれます（`.env.deploy` に書いてあればスキップされます）。

* **AWS リージョン**: 例 `ap-northeast-1`
* **S3 バケット名**: 例 `erpsys.mediatec-isshin.co.jp`（`s3://` は不要）
* **CloudFront Distribution ID**: 例 `E123ABCDEF`
* **AWS\_ACCESS\_KEY\_ID**（非表示入力）
* **AWS\_SECRET\_ACCESS\_KEY**（非表示入力）

最後に確認ダイアログが表示され、**`y`** で実行されます。

### 3) 実行されること

* `pnpm install --frozen-lockfile`
* `pnpm run lint`
* `pnpm run test`
* `pnpm run generate`（Nuxt SSG／出力は `dist/`）
* `aws s3 sync dist s3://<バケット> --delete`
* `aws cloudfront create-invalidation --paths "/*"`

## `.env.deploy`（任意）

**bash 形式の `KEY=VALUE`** でプロジェクト直下に作成すると、自動で読み込まれます。
※ **機密情報なのでコミット禁止**（`.gitignore` に追加）

```dotenv
# .env.deploy（IAMユーザー想定）
AWS_REGION=ap-northeast-1
AWS_S3_BUCKET=erpsys.mediatec-isshin.co.jp
AWS_CLOUDFRONT_DISTRIBUTION_ID=E123ABCDEF
AWS_ACCESS_KEY_ID=AKIAxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxx
```

> 補足：SSO/STS などの一時クレデンシャルを使う場合のみ `AWS_SESSION_TOKEN` が必要です。
> 本プロジェクトは **IAM ユーザー運用**を想定しているため通常は不要です。

## 非対話（CI などで使う場合）

```bash
NONINTERACTIVE=1 \
ENVIRONMENT=production \
AWS_REGION=ap-northeast-1 \
AWS_S3_BUCKET=erpsys.mediatec-isshin.co.jp \
AWS_CLOUDFRONT_DISTRIBUTION_ID=E123ABCDEF \
AWS_ACCESS_KEY_ID=AKIA... \
AWS_SECRET_ACCESS_KEY=... \
./deploy.sh production
```

## 動作確認（デバッグ表示）

読み込まれた環境変数を確認したい場合は `DEBUG=1` を付けて実行します。

```bash
DEBUG=1 ./deploy.sh production
```

## よくある質問（FAQ）

### Q. Node のバージョンが違うと止まりますか？

A. 止まりません。推奨は `22.13.1` ですが、異なる場合は **警告のみ**で続行します。

### Q. Nuxt の出力先はどこを見ていますか？

A. 本スクリプトは **`dist/` 固定**です。`pnpm run generate` の出力先が `dist/` であることを前提にしています。

### Q. AWS 認証は毎回キー入力が必要？

A. `.env.deploy` に設定するか、対話入力してください。`aws configure` 済みのプロファイル運用に切り替える場合は、スクリプトの環境変数読込ロジックを変更するか、実行前に適切な環境変数をエクスポートしてください。

### Q. 乾式実行（dry run）したい

A. 一時的にコマンドを書き換えて実行してください。

```bash
aws s3 sync dist "s3://$AWS_S3_BUCKET" --delete --dryrun
```

## トラブルシュート

| 症状                         | 原因/確認ポイント                              | 対処                                                                      |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------------- |
| `aws: command not found`   | AWS CLI 未インストール                        | AWS CLI v2 をインストール                                                      |
| `出力ディレクトリ "dist" が見つかりません` | `pnpm run generate` の出力先が `dist/` ではない | `package.json` の `generate` を見直す                                        |
| S3 へアップロードは成功するが反映が遅い      | CloudFront のキャッシュ                      | Invalidation 完了まで数分。急ぐ場合は対象パスを限定（例：`/index.html`）                       |
| MIME タイプやキャッシュヘッダがおかしい     | S3 オブジェクトのメタデータ                        | `aws s3 sync` に `--content-type` や `--cache-control` を付与（拡張子ごとに条件分岐が必要） |
| **`InvalidAccessKeyId`**   | 入力・設定された Access Key が誤り/無効、値に不可視文字が混入  | 下の詳細手順を参照                                                               |

### `InvalidAccessKeyId` の切り分け手順

1. **読み込んだ値を可視化**

   ```bash
   declare -p AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY | cat -A
   # 末尾に ^M(= \r) やスペースが見えたら .env.deploy を修正
   ```

2. **STS が呼べるか確認**

   ```bash
   aws sts get-caller-identity
   ```

   * 同じエラーなら **キーが無効 or タイポ** の可能性が高いです。

3. **環境変数のリセットと再入力**

   ```bash
   unset AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_SESSION_TOKEN
   ./deploy.sh production
   # 対話で正しいキーを再入力
   ```

4. **改行コードの確認（Windows 由来ファイル対策）**

   ```bash
   file .env.deploy
   # CRLF と出たら:
   dos2unix .env.deploy
   ```

## セキュリティ注意

* **秘密情報はコミットしない**（`.env.deploy` は `.gitignore` に追加）
* 共有 PC では対話入力後のシェル履歴・スクリーンショット共有に注意
* 将来的に CI へ戻す場合は **GitHub OIDC + IAM ロール**への移行を推奨（長期キーを保有しない運用）

## コマンド早見表

```bash
# 対話モード（基本）
./deploy.sh production

# 実行権限を付与
chmod +x ./deploy.sh

# デバッグ表示
DEBUG=1 ./deploy.sh production

# 非対話（CI 相当）
NONINTERACTIVE=1 ENVIRONMENT=production \
AWS_REGION=ap-northeast-1 \
AWS_S3_BUCKET=erpsys.mediatec-isshin.co.jp \
AWS_CLOUDFRONT_DISTRIBUTION_ID=E123ABCDEF \
AWS_ACCESS_KEY_ID=AKIA... AWS_SECRET_ACCESS_KEY=... \
./deploy.sh production
```
