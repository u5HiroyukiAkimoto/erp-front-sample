import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand,
  type InitiateAuthCommandOutput,
  type RespondToAuthChallengeCommandOutput,
  type ChallengeNameType,
} from '@aws-sdk/client-cognito-identity-provider'
import type {
  AuthTokens,
  LoginCredentials,
  NewPasswordCredentials,
  ForgotPasswordCredentials,
  ConfirmForgotPasswordCredentials,
} from '~/stores/auth/types'

export const useCognitoAuth = () => {
  const config = useRuntimeConfig()

  // Cognitoクライアントの初期化
  const cognitoClient = new CognitoIdentityProviderClient({
    region: config.public.awsRegion,
  })

  /**
   * ユーザーログイン
   */
  const initiateAuth = async (credentials: LoginCredentials) => {
    const command = new InitiateAuthCommand({
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: config.public.cognitoClientId,
      AuthParameters: {
        USERNAME: credentials.username,
        PASSWORD: credentials.password,
      },
    })

    try {
      const response = await cognitoClient.send(command)
      return response
    } catch (error) {
      console.error('Cognito login error:', error)
      throw error
    }
  }

  /**
   * チャレンジレスポンス（新しいパスワード設定など）
   */
  const respondToAuthChallenge = async (
    challengeName: string,
    session: string,
    credentials: NewPasswordCredentials,
    username: string
  ) => {
    const challengeResponses: Record<string, string> = {
      USERNAME: username,
      NEW_PASSWORD: credentials.newPassword,
    }

    // ユーザー属性が指定されている場合は追加
    if (credentials.userAttributes) {
      Object.entries(credentials.userAttributes).forEach(([key, value]) => {
        challengeResponses[`userAttributes.${key}`] = value
      })
    }

    const command = new RespondToAuthChallengeCommand({
      ClientId: config.public.cognitoClientId,
      ChallengeName: challengeName as ChallengeNameType,
      Session: session,
      ChallengeResponses: challengeResponses,
    })

    try {
      const response = await cognitoClient.send(command)
      return response
    } catch (error) {
      console.error('Cognito challenge response error:', error)
      throw error
    }
  }

  /**
   * リフレッシュトークンを使用してアクセストークンを更新
   */
  const refreshAuthTokens = async (refreshToken: string) => {
    const command = new InitiateAuthCommand({
      AuthFlow: 'REFRESH_TOKEN_AUTH',
      ClientId: config.public.cognitoClientId,
      AuthParameters: {
        REFRESH_TOKEN: refreshToken,
      },
    })

    try {
      const response = await cognitoClient.send(command)
      return response
    } catch (error) {
      console.error('Cognito token refresh error:', error)
      throw error
    }
  }

  /**
   * パスワードリセット申請
   */
  const forgotPassword = async (credentials: ForgotPasswordCredentials) => {
    const command = new ForgotPasswordCommand({
      ClientId: config.public.cognitoClientId,
      Username: credentials.username,
    })

    try {
      const response = await cognitoClient.send(command)
      return response
    } catch (error) {
      console.error('Cognito forgot password error:', error)
      throw error
    }
  }

  /**
   * パスワードリセット確認（確認コード + 新しいパスワード）
   */
  const confirmForgotPassword = async (
    credentials: ConfirmForgotPasswordCredentials
  ) => {
    const command = new ConfirmForgotPasswordCommand({
      ClientId: config.public.cognitoClientId,
      Username: credentials.username,
      ConfirmationCode: credentials.confirmationCode,
      Password: credentials.newPassword,
    })

    try {
      const response = await cognitoClient.send(command)
      return response
    } catch (error) {
      console.error('Cognito confirm forgot password error:', error)
      throw error
    }
  }

  /**
   * Cognitoレスポンスから認証トークンを抽出
   */
  const extractTokensFromResponse = (
    response: InitiateAuthCommandOutput | RespondToAuthChallengeCommandOutput
  ): AuthTokens | null => {
    const authResult = response.AuthenticationResult
    if (!authResult?.AccessToken || !authResult?.IdToken) {
      return null
    }

    return {
      accessToken: authResult.AccessToken,
      idToken: authResult.IdToken,
      refreshToken: authResult.RefreshToken || '',
    }
  }

  /**
   * Cognitoエラーメッセージを日本語に変換
   */
  const formatCognitoError = (
    error: Error & { name?: string; __type?: string }
  ): string => {
    const errorCode = error.name || error.__type || 'UnknownError'

    switch (errorCode) {
      case 'NotAuthorizedException':
        if (error.message.includes('Cannot modify an already provided email')) {
          return 'メールアドレスは既に設定されているため変更できません'
        }
        return 'ユーザー名またはパスワードが正しくありません'
      case 'UserNotConfirmedException':
        return 'ユーザーが確認されていません'
      case 'PasswordResetRequiredException':
        return 'パスワードのリセットが必要です'
      case 'UserNotFoundException':
        return 'このメールアドレスは登録されていません'
      case 'TooManyRequestsException':
        return 'リクエストが多すぎます。しばらく待ってから再試行してください'
      case 'TooManyFailedAttemptsException':
        return '試行回数を超過しました。最初からやり直してください'
      case 'InvalidPasswordException':
        return 'パスワードが要件を満たしていません。8文字以上、大文字・小文字・数字を含めてください'
      case 'InvalidParameterException':
        return '無効なメールアドレスです'
      case 'CodeMismatchException':
        return '確認コードが無効です'
      case 'ExpiredCodeException':
        return '確認コードが期限切れです'
      case 'LimitExceededException':
        return '制限を超えました'
      case 'ResourceNotFoundException':
        return 'リソースが見つかりません'
      default:
        return error.message || '認証エラーが発生しました'
    }
  }

  return {
    initiateAuth,
    respondToAuthChallenge,
    refreshAuthTokens,
    extractTokensFromResponse,
    formatCognitoError,
    forgotPassword,
    confirmForgotPassword,
  }
}
