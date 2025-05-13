## アプリケーション概要

- Nuxt3（Vue3）を利用した SSR/SSG 対応の Web アプリケーション
- Container/Presentation パターンを採用し、UI とロジックを分離
- Pinia による状態管理
- Tailwind CSS, Vuetify による UI フレームワーク
- E2E/ユニットテスト環境（Vitest, Playwright）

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

```bash
# 依存パッケージのインストール
pnpm install

# 開発サーバー起動
pnpm dev

# 本番ビルド
pnpm build

# 本番ビルドのプレビュー
pnpm preview
```

---

## 参考

- [Nuxt 公式ドキュメント](https://nuxt.com/docs/getting-started/introduction)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vuetify](https://vuetifyjs.com/ja/)

---

# アプリケーションの構成案

https://tfz.backlog.com/document/KUMAYOKO/e/0194df6734e67e65a903e90ec6382fe6

# アーキテクチャ

https://app.diagrams.net/#G1zPnx4nWcs8Itv0dKp0sPDZWmNQr0rkZz#%7B%22pageId%22%3A%22LdVlqngsXKRHAfuATZj3%22%7D
