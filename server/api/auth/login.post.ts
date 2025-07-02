import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
} from '@aws-sdk/client-cognito-identity-provider'

interface LoginRequestBody {
  username: string
  password: string
}

export default defineEventHandler(async (event) => {
  if (event.node.req.method !== 'POST') {
    throw createError({
      statusCode: 405,
      statusMessage: 'Method Not Allowed',
    })
  }

  try {
    const body = await readBody<LoginRequestBody>(event)
    const { username, password } = body

    if (!username || !password) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ユーザー名とパスワードは必須です',
      })
    }

    const config = useRuntimeConfig()

    const client = new CognitoIdentityProviderClient({
      region: config.public.awsRegion as string,
    })

    const command = new InitiateAuthCommand({
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: config.public.cognitoClientId as string,
      AuthParameters: {
        USERNAME: username,
        PASSWORD: password,
      },
    })

    const response = await client.send(command)

    // チャレンジが必要な場合
    if (response.ChallengeName) {
      return {
        challengeName: response.ChallengeName,
        session: response.Session,
        challengeParameters: response.ChallengeParameters,
      }
    }

    // 認証成功の場合
    if (response.AuthenticationResult) {
      return {
        tokens: {
          accessToken: response.AuthenticationResult.AccessToken,
          idToken: response.AuthenticationResult.IdToken,
          refreshToken: response.AuthenticationResult.RefreshToken,
        },
      }
    }

    throw createError({
      statusCode: 500,
      statusMessage: '予期しないレスポンス',
    })
  } catch (error: unknown) {
    console.error('ログインエラー:', error)

    // Cognitoのエラーメッセージを日本語化
    let statusMessage = 'ログインに失敗しました'

    if (error && typeof error === 'object' && 'name' in error) {
      const errorName = (error as { name: string }).name

      if (errorName === 'NotAuthorizedException') {
        statusMessage = 'ユーザー名またはパスワードが正しくありません'
      } else if (errorName === 'UserNotConfirmedException') {
        statusMessage = 'ユーザーが確認されていません'
      } else if (errorName === 'PasswordResetRequiredException') {
        statusMessage = 'パスワードのリセットが必要です'
      } else if (errorName === 'UserNotFoundException') {
        statusMessage = 'ユーザーが見つかりません'
      } else if (errorName === 'TooManyRequestsException') {
        statusMessage =
          'リクエストが多すぎます。しばらく時間をおいてから再試行してください'
      }
    }

    const statusCode =
      error && typeof error === 'object' && 'statusCode' in error
        ? (error as { statusCode: number }).statusCode
        : 401

    throw createError({
      statusCode,
      statusMessage,
    })
  }
})
