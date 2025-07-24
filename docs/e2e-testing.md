# E2E テスト

このプロジェクトでは、[Playwright](https://playwright.dev/)を使用して E2E（End-to-End）テストを実行します。

## セットアップ

E2E テストに必要な依存関係は既にインストール済みです。初回実行時にブラウザが自動でダウンロードされます。

## テストの実行

### すべてのテストを実行

```bash
npm run test:e2e
```

### 特定のブラウザでのみテスト実行

```bash
# Chromiumのみ
npm run test:e2e -- --project=chromium

# Firefoxのみ
npm run test:e2e -- --project=firefox

# Webkitのみ
npm run test:e2e -- --project=webkit
```

### UI モードでテスト実行（デバッグに便利）

```bash
npm run test:e2e:ui
```

### デバッグモードでテスト実行

```bash
npm run test:e2e:debug
```

### テストレポートの表示

```bash
npm run test:e2e:report
```

## テストファイルの構成

```
tests/e2e/
├── home.spec.ts          # ホームページのテスト
├── login.spec.ts         # ログイン機能のテスト
├── fixtures.ts           # テスト用フィクスチャ
└── utils/
    ├── login-page.ts     # ログインページのページオブジェクト
    └── test-helpers.ts   # 共通のヘルパー関数
```

## テストの書き方

### 基本的なテスト構造

```typescript
import { test, expect } from '@playwright/test'

test.describe('機能名', () => {
  test('テストケース名', async ({ page }) => {
    // テストの実装
    await page.goto('/path')
    await expect(page.locator('selector')).toBeVisible()
  })
})
```

### ページオブジェクトパターンの使用

```typescript
import { LoginPage } from './utils/login-page'

test('ログインテスト', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.goto()
  await loginPage.login('user@example.com', 'password')
})
```

## 設定

### 環境変数

テスト用の環境変数は `.env.test` ファイルで設定できます：

```env
PLAYWRIGHT_BASE_URL=http://localhost:3000
PLAYWRIGHT_HEADLESS=false
PLAYWRIGHT_SLOWMO=100
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=testpassword123
```

### Playwright 設定

`playwright.config.ts` でテストの設定を変更できます：

- テストディレクトリ
- ブラウザ設定
- タイムアウト設定
- レポート設定
- ベース URL

## よく使用するコマンド

```bash
# 新しいテストファイルを生成
npx playwright codegen http://localhost:3000

# 特定のテストファイルのみ実行
npm run test:e2e tests/e2e/login.spec.ts

# ヘッドレスモードでテスト実行
npm run test:e2e -- --headed

# 並列実行数を指定
npm run test:e2e -- --workers=2

# 特定のテストケースのみ実行
npm run test:e2e -- --grep "ログイン"
```

## トラブルシューティング

### ブラウザが見つからないエラー

```bash
npx playwright install
```

### タイムアウトエラー

- `playwright.config.ts` の `timeout` 設定を調整
- テスト内の `waitFor` の時間を調整
- アプリケーションの起動を待つ

### セレクタが見つからないエラー

- ブラウザの開発者ツールで正しいセレクタを確認
- `data-testid` 属性の追加を検討
- より汎用的なセレクタの使用

## ベストプラクティス

1. **ページオブジェクトパターンの使用**: 再利用可能なページクラスを作成
2. **適切な待機**: 要素の表示やページの読み込みを適切に待つ
3. **信頼性の高いセレクタ**: `data-testid` 属性の使用を推奨
4. **独立したテスト**: 各テストが他のテストに依存しないようにする
5. **適切なクリーンアップ**: テスト後のデータクリーンアップ
