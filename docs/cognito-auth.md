# AWS Cognito 認証 実装ガイド

## 概要

AWS Cognito を使用したユーザー認証システムを実装しました。OIDC トークンは Cookie に保存され、ユーザー情報は jwt-decode で解析して Pinia ストアで管理されます。

## 実装内容

### 1. 認証フロー

#### 通常のログイン（2 回目以降）

1. ユーザーがメールアドレスとパスワードを入力
2. AWS Cognito の InitiateAuth を呼び出し
3. 認証成功時はトークンを取得して Cookie に保存
4. ID トークンからユーザー情報を抽出してストアに保存

#### 初回ログイン（新しいパスワード設定）

1. ユーザーが一時パスワードでログイン
2. `NEW_PASSWORD_REQUIRED` チャレンジが返される
3. 新しいパスワード設定フォームを表示
4. RespondToAuthChallenge でパスワードを設定
5. 認証成功後、トークンを保存

### 2. ファイル構成

```
# Core Implementation
stores/auth/index.ts                          # 認証ストア
stores/auth/types.ts                          # 認証関連の型定義
composables/auth/use-cognito-auth.ts          # AWS Cognito 操作用Composable
composables/auth/use-auth-validation.ts      # 認証フォームバリデーション用Composable

# API Endpoints
server/api/auth/login.post.ts                 # ログインAPI
server/api/auth/challenge.post.ts             # チャレンジレスポンスAPI
server/api/auth/refresh.post.ts               # トークンリフレッシュAPI

# Frontend
plugins/auth.client.ts                        # 認証プラグイン
middleware/auth.global.ts                     # 認証ミドルウェア
components/ui/form/new-password.vue            # 新しいパスワード設定フォーム
pages/login/index.vue                         # ログインページ

# Tests
composables/auth/__test__/use-cognito-auth.test.ts        # Cognito Composableテスト
composables/auth/__test__/use-auth-validation.test.ts     # バリデーションテスト
```

### 3. 環境変数

以下の環境変数を設定してください：

```bash
# AWS Cognito 設定
NUXT_PUBLIC_AWS_REGION=ap-northeast-1
NUXT_PUBLIC_COGNITO_USER_POOL_ID=your_user_pool_id
NUXT_PUBLIC_COGNITO_CLIENT_ID=your_client_id
NUXT_PUBLIC_COGNITO_DOMAIN=your_cognito_domain
```

### 4. インストールされたパッケージ

- `aws-sdk`: AWS SDK のフルセット
- `@aws-sdk/client-cognito-identity-provider`: Cognito 専用クライアント
- `jwt-decode`: JWT トークンの解析用（既存）

### 5. Composable の主要機能

#### useCognitoAuth

AWS Cognito との直接的な操作を行う Composable：

- `initiateAuth()`: ユーザーログイン
- `respondToAuthChallenge()`: チャレンジレスポンス（新しいパスワード設定など）
- `refreshAuthTokens()`: リフレッシュトークンを使用したアクセストークン更新
- `forgotPassword()`: パスワードリセット申請
- `confirmForgotPassword()`: パスワードリセット確認
- `extractTokensFromResponse()`: Cognito レスポンスから認証トークンを抽出
- `formatCognitoError()`: Cognito エラーメッセージを日本語に変換

#### useAuthValidation

認証フォームのバリデーションルールを提供する Composable：

- `emailRules`: メールアドレスのバリデーションルール
- `basicPasswordRules`: 基本パスワードのバリデーションルール（ログイン用）
- `newPasswordRules`: 新しいパスワードのバリデーションルール（セキュアなパスワード用）
- `nameRules`: 名前のバリデーションルール
- `codeRules`: 確認コードのバリデーションルール
- `createConfirmPasswordRules()`: パスワード確認のバリデーションルールを動的生成

### 6. 認証ストアの主要機能

#### State

- `user`: ユーザー情報
- `isAuthenticated`: 認証状態
- `isLoading`: ローディング状態
- `error`: エラーメッセージ
- `challengeName`: チャレンジ名
- `challengeSession`: チャレンジセッション

#### Actions

- `login()`: ログイン処理
- `respondToChallenge()`: チャレンジレスポンス
- `setAuthTokens()`: トークンの設定と Cookie への保存
- `loadFromCookies()`: Cookie からの認証情報復元
- `refreshTokens()`: トークンのリフレッシュ
- `logout()`: ログアウト処理

### 7. セキュリティ設定

- トークンは httpOnly=false、secure=true、sameSite=strict で保存
- アクセストークンと ID トークン: 7 日間有効
- リフレッシュトークン: 30 日間有効
- **Cookie 有効期限: 動的設定（JWT の exp 値に基づく）**
  - **アクセストークン・ID トークン**: JWT の実際の有効期限（通常 60 分程度）
  - **リフレッシュトークン**: 30 日固定
  - セキュリティとユーザビリティのバランスを考慮した設計
  - トークンの有効期限と Cookie の有効期限が一致するため、期限切れトークンが自動的にクリーンアップされる

### 8. 使用方法

#### ログイン

```typescript
const authStore = useAuthStore()

const result = await authStore.login({
  username: 'user@example.com',
  password: 'password123',
})

if (result.success) {
  if (result.challenge) {
    // チャレンジが必要
    console.log('チャレンジ:', result.challengeName)
  } else {
    // ログイン成功
    navigateTo('/')
  }
}
```

#### 新しいパスワード設定

```typescript
const result = await authStore.respondToChallenge({
  newPassword: 'NewPassword123!',
  userAttributes: {
    name: '山田太郎',
    email: 'yamada@example.com',
  },
})
```

#### ログアウト

```typescript
await authStore.logout()
```

#### バリデーション使用例

```typescript
// フォームバリデーションの使用
const { emailRules, newPasswordRules, createConfirmPasswordRules } =
  useAuthValidation()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')

// パスワード確認のバリデーションルールを動的生成
const confirmPasswordRules = createConfirmPasswordRules(password)
```

#### Cognito 直接操作の使用例

```typescript
// 低レベルなCognito操作が必要な場合
const { initiateAuth, formatCognitoError } = useCognitoAuth()

try {
  const response = await initiateAuth({
    username: 'user@example.com',
    password: 'password123',
  })
  // レスポンス処理
} catch (error) {
  const errorMessage = formatCognitoError(error)
  console.error(errorMessage)
}
```

### 9. エラーハンドリング

Cognito の主要なエラーメッセージは日本語化されています：

- `NotAuthorizedException`: ユーザー名またはパスワードが正しくありません
- `UserNotFoundException`: ユーザーが見つかりません
- `InvalidPasswordException`: パスワードが要件を満たしていません
- `TooManyRequestsException`: リクエストが多すぎます

### 10. テスト

認証機能の包括的なユニットテストが実装されています：

#### use-cognito-auth.test.ts

- AWS Cognito との全ての操作をテスト（35 テストケース）
- AWS SDK のモック化による安全なテスト実行
- 正常系・異常系の両方をカバー
- 日本語エラーメッセージの変換テスト
- エッジケースの処理テスト

#### use-auth-validation.test.ts

- 全てのバリデーションルールをテスト（31 テストケース）
- メール、パスワード、名前、確認コードのバリデーション
- 動的パスワード確認ルールのテスト
- エッジケース（null/undefined 値、長い文字列）のテスト

#### テスト実行

```bash
# 全テスト実行
npm test

# 認証関連テストのみ実行
npm test composables/auth/__test__/
```

### 11. 認証ミドルウェア

すべてのページで認証チェックが行われ、未認証の場合はログインページにリダイレクトされます。

### 12. Cookie 有効期限の動的設定

**改善版実装（2025 年 7 月追加）**

Cookie の maxAge を JWT トークンの実際の有効期限（exp 値）に基づいて動的に設定するように改善しました：

#### 設計の変更点

```typescript
// 以前（固定値）
maxAge: 30 * 24 * 60 * 60 // 30日固定

// 改善後（動的計算）
const calculateCookieMaxAge = (token: string): number => {
  try {
    const decoded = jwtDecode<JWTPayload>(token)

    if (!decoded.exp || typeof decoded.exp !== 'number') {
      return 60 * 60 // デフォルト1時間
    }

    const now = Math.floor(Date.now() / 1000)
    const expiresIn = decoded.exp - now

    // 最小1分、最大30日の範囲でクランプ
    return Math.max(60, Math.min(expiresIn, 30 * 24 * 60 * 60))
  } catch {
    return 60 * 60 // エラー時は1時間
  }
}
```

#### メリット

1. **セキュリティの向上**: トークンの実際の有効期限と Cookie の有効期限が一致
2. **自動クリーンアップ**: 期限切れトークンの Cookie が自動的に削除される
3. **適切な範囲制限**: 最小 1 分、最大 30 日の範囲内で動作

#### 各トークンの扱い

- **アクセストークン**: JWT の exp 値に基づく（通常 60 分程度）
- **ID トークン**: JWT の exp 値に基づく（通常 60 分程度）
- **リフレッシュトークン**: 30 日固定（長期間有効なため）

#### 従来の 30 日固定設定からの変更理由

- **問題**: JWT トークン（60 分）と Cookie（30 日）の有効期限が大きく乖離
- **解決**: JWT の実際の有効期限に合わせることで、より適切なセキュリティレベルを実現
- **互換性**: リフレッシュトークンは 30 日のまま維持し、自動再認証機能を保持

### 13. 次のステップ

パスワードリセット機能は`useCognitoAuth` composable に既に実装されています：

- `forgotPassword()`: パスワードリセット申請
- `confirmForgotPassword()`: パスワードリセット確認

## トラブルシューティング

### Cognito の設定確認事項

1. User Pool で USER_PASSWORD_AUTH が有効になっていること
2. App Client が適切に設定されていること
3. パスワードポリシーが設定されていること

### 開発時の注意点

- 本番環境では Cookie の secure 属性を true に設定
- CORS 設定を適切に行う
- ログレベルを適切に設定する

### 14. 次のステップ
