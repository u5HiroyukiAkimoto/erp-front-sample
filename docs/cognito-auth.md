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
stores/auth/index.ts                          # 認証ストア
server/api/auth/login.post.ts                 # ログインAPI
server/api/auth/challenge.post.ts             # チャレンジレスポンスAPI
server/api/auth/refresh.post.ts               # トークンリフレッシュAPI
plugins/auth.client.ts                        # 認証プラグイン
middleware/auth.global.ts                     # 認証ミドルウェア
components/ui/form/new-password.vue            # 新しいパスワード設定フォーム
pages/login/index.vue                         # ログインページ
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

### 5. 認証ストアの主要機能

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

### 6. セキュリティ設定

- トークンは httpOnly=false、secure=true、sameSite=strict で保存
- アクセストークンと ID トークン: 7 日間有効
- リフレッシュトークン: 30 日間有効

### 7. 使用方法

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

### 8. エラーハンドリング

Cognito の主要なエラーメッセージは日本語化されています：

- `NotAuthorizedException`: ユーザー名またはパスワードが正しくありません
- `UserNotFoundException`: ユーザーが見つかりません
- `InvalidPasswordException`: パスワードが要件を満たしていません
- `TooManyRequestsException`: リクエストが多すぎます

### 9. 認証ミドルウェア

すべてのページで認証チェックが行われ、未認証の場合はログインページにリダイレクトされます。

### 10. 次のステップ

パスワードリセット機能の実装が必要な場合は、以下の API を追加実装してください：

- ForgotPassword
- ConfirmForgotPassword

## トラブルシューティング

### Cognito の設定確認事項

1. User Pool で USER_PASSWORD_AUTH が有効になっていること
2. App Client が適切に設定されていること
3. パスワードポリシーが設定されていること

### 開発時の注意点

- 本番環境では Cookie の secure 属性を true に設定
- CORS 設定を適切に行う
- ログレベルを適切に設定する
