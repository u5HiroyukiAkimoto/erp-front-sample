## アプリケーション概要

- Nuxt3（Vue3）を利用した SSR/SSG 対応の Web アプリケーション
- Container/Presentation パターンを採用し、UI とロジックを分離
- Pinia による状態管理
- Tailwind CSS, Vuetify による UI フレームワーク
- E2E/ユニットテスト環境（Vitest, Playwright）
- GitHub Actions による CI/CD パイプライン

![Build Status](https://github.com/mediatec-isshin/ERP-Front/workflows/Build%20Test%20on%20PR/badge.svg)
![E2E Tests](https://github.com/mediatec-isshin/ERP-Front/workflows/E2E%20Tests/badge.svg)

---

## ディレクトリ構成

```
├── assets/         # 静的アセット（画像、スタイルシートなど）
├── components/     # プレゼンテーション/UIコンポーネント・コンテナコンポーネント
│   ├── ui/         # 小規模で再利用性の高いUIコンポーネント
│   └── containers/ # ビジネスロジックを含むコンテナ
├── composables/    # 再利用可能なロジック（Hooks/Composables）
├── layouts/        # アプリ全体のレイアウト
├── middleware/     # ルートミドルウェア（認証チェック等）
├── pages/          # ページコンポーネント（Nuxtのルーティング）
├── plugins/        # Nuxtプラグイン
├── public/         # 公開用静的ファイル
├── stores/         # Piniaストア（状態管理）
├── tests/          # テストコード
├── nuxt.config.ts  # Nuxt 設定ファイル
├── package.json    # 依存パッケージ・スクリプト
└── README.md       # プロジェクト概要
```

---

## 主要ディレクトリ詳細

- **assets/**: 画像やスタイルシートなどの静的アセット
- **components/ui/**: ボタンやモーダルなど、ロジックを持たない再利用可能な UI 部品
- **components/containers/**: ビジネスロジックを持つコンテナコンポーネント（例：認証、ダッシュボード等）
- **composables/**: 認証や API 通信など、再利用可能なロジック（Vue3 Composition API）
- **layouts/**: アプリ全体のレイアウト（Header, Footer など）
- **middleware/**: ルートガードや認証チェック
- **pages/**: ルーティングに対応したページコンポーネント
- **plugins/**: Nuxt プラグイン（例：Sentry, FontAwesome, Day.js など）
- **stores/**: Pinia による状態管理
- **tests/**: ユニットテスト・E2E テスト

---

## インストール済み主要パッケージ

- **nuxt**: Nuxt3 本体。Vue3 ベースのフレームワーク。
- **vue**: Vue.js 本体。
- **@pinia/nuxt, pinia**: 状態管理ライブラリ Pinia と Nuxt 連携。
- **@nuxtjs/tailwindcss**: Tailwind CSS を Nuxt で利用するためのモジュール。
- **vuetify-nuxt-module**: Vuetify（マテリアルデザイン UI）を Nuxt で利用。
- **@fortawesome/**: FontAwesome アイコン関連パッケージ。
- **dayjs**: 軽量な日付操作ライブラリ。
- **jwt-decode**: JWT トークンのデコード用。
- **eslint, @nuxt/eslint**: コードリントツール。
- **typescript**: 型安全な開発のための TypeScript。
- **vitest, @vue/test-utils, happy-dom**: ユニットテスト環境。
- **playwright-core**: E2E テスト用。
- **その他**: import-in-the-middle（インポートフック）、各種開発補助パッケージ。

---

## セットアップ・起動方法

### 初回セットアップ

```bash
# 依存パッケージのインストール
pnpm install

# E2Eテスト用ブラウザのインストール（初回のみ必須）
pnpm run test:e2e:install
# または
pnpm exec playwright install
```

### 開発サーバー

```bash
# 開発サーバー起動
pnpm dev

# 本番ビルド
pnpm build

# 本番ビルドのプレビュー
pnpm preview
```

### テストの実行

```bash
# ユニットテスト
pnpm test

# ユニットテスト（ウォッチモード）
pnpm test:watch

# ユニットテスト（カバレッジ付き）
pnpm test:coverage

# E2Eテスト（全ブラウザ）
pnpm test:e2e

# E2Eテスト（UIモード）
pnpm test:e2e:ui

# E2Eテスト（デバッグモード）
pnpm test:e2e:debug

# E2Eテスト（ヘッド付きモード - ブラウザを表示）
pnpm test:e2e:headed

# E2Eテスト（特定ブラウザのみ）
pnpm test:e2e:chromium   # Chromiumのみ
pnpm test:e2e:firefox    # Firefoxのみ
pnpm test:e2e:webkit     # WebKitのみ
```

> **注意**: E2E テストを初めて実行する場合は、必ず `pnpm run test:e2e:install` を実行してブラウザをインストールしてください。

### Windows 環境での E2E テスト

Windows 環境で E2E テストが不安定な場合は、以下の専用設定を使用してください：

```bash
# Windows環境向けの設定でテスト実行
npx playwright test --config=playwright.config.windows.ts

# Chromiumのみでテスト（最も安定）
pnpm test:e2e:chromium
```

**Windows 環境での注意点:**

- ネットワーク関連のエラーが発生しやすいため、再試行が自動的に行われます
- `networkidle` 待機でタイムアウトが発生する場合がありますが、テストは続行されます
- 並列実行を無効化してワーカー数を 1 に制限しています

---

## CI/CD

このプロジェクトでは GitHub Actions を使用して自動化されたテストとデプロイを行っています。

### ワークフロー

1. **Build Test on PR** (`.github/workflows/build-test-pr.yml`)

   - プルリクエスト作成・更新時に実行
   - リント、ユニットテスト、E2E テスト（Chromium）を実行
   - カバレッジレポートを PR にコメント

2. **E2E Tests** (`.github/workflows/e2e-tests.yml`)

   - 複数ブラウザ（Chromium、Firefox、WebKit）での E2E テスト
   - 手動実行も可能
   - テスト結果とスクリーンショットを保存

3. **Test Status Check** (`.github/workflows/test-status.yml`)
   - テスト結果のサマリーを PR にコメント

### バッジ

![Build Status](https://github.com/mediatec-isshin/ERP-Front/workflows/Build%20Test%20on%20PR/badge.svg)
![E2E Tests](https://github.com/mediatec-isshin/ERP-Front/workflows/E2E%20Tests/badge.svg)

---

## 🤖 Dependabot 依存関係自動更新

このプロジェクトでは Dependabot を使用して依存関係の自動更新を行っています。

### 設定内容

- **更新頻度**: 毎週月曜日 10:00 (JST)
- **対象**: npm パッケージ、GitHub Actions
- **自動マージ**: パッチ・マイナーバージョン（テスト成功時）
- **手動レビュー**: メジャーバージョン更新のみ

### 自動マージ条件

以下の条件をすべて満たした場合、Dependabot PR が自動マージされます：

1. パッチまたはマイナーバージョン更新
2. リンターエラーなし (`pnpm run lint`)
3. ユニットテスト成功 (`pnpm run test`)
4. ビルド成功 (`pnpm run build-dev`)

### メジャーバージョン更新

メジャーバージョン更新は破壊的変更を含む可能性があるため、自動マージされません。
手動でコードレビューを行い、必要に応じてコードの修正を行った後にマージしてください。

### 設定ファイル

- `.github/dependabot.yml` - Dependabot 設定
- `.github/workflows/dependabot-auto-merge.yml` - 自動マージワークフロー
- `.github/PULL_REQUEST_TEMPLATE/dependabot.md` - Dependabot PR テンプレート

---

## 参考

- [Nuxt 公式ドキュメント](https://nuxt.com/docs/getting-started/introduction)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vuetify](https://vuetifyjs.com/ja/)
- [Playwright ドキュメント](https://playwright.dev/)
- [Vitest ドキュメント](https://vitest.dev/)

---
