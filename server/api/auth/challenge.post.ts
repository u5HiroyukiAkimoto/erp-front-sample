import {
  CognitoIdentityProviderClient,
  RespondToAuthChallengeCommand,
} from '@aws-sdk/client-cognito-identity-provider'

interface ChallengeRequestBody {
  challengeName: string
  session: string
  newPassword: string
  userAttributes?: Record<string, string>
}

export default defineEventHandler(async (event) => {
  if (event.node.req.method !== 'POST') {
    throw createError({
      statusCode: 405,
      statusMessage: 'Method Not Allowed',
    })
  }

  try {
    const body = await readBody<ChallengeRequestBody>(event)
    const { challengeName, session, newPassword, userAttributes } = body

    if (!challengeName || !session || !newPassword) {
      throw createError({
        statusCode: 400,
        statusMessage: '必要なパラメータが不足しています',
      })
    }

    const config = useRuntimeConfig()

    const client = new CognitoIdentityProviderClient({
      region: config.public.awsRegion as string,
    })

    // チャレンジレスポンスを構築
    const challengeResponses: Record<string, string> = {
      NEW_PASSWORD: newPassword,
    }

    // ユーザー属性がある場合は追加
    if (userAttributes) {
      Object.entries(userAttributes).forEach(([key, value]) => {
        challengeResponses[`userAttributes.${key}`] = value
      })
    }

    const command = new RespondToAuthChallengeCommand({
      ClientId: config.public.cognitoClientId as string,
      ChallengeName: challengeName as 'NEW_PASSWORD_REQUIRED',
      Session: session,
      ChallengeResponses: challengeResponses,
    })

    const response = await client.send(command)

    // さらにチャレンジが必要な場合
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
    console.error('チャレンジレスポンスエラー:', error)

    // Cognitoのエラーメッセージを日本語化
    let statusMessage = 'チャレンジレスポンスに失敗しました'

    if (error && typeof error === 'object' && 'name' in error) {
      const errorName = (error as { name: string }).name

      if (errorName === 'InvalidPasswordException') {
        statusMessage = 'パスワードが要件を満たしていません'
      } else if (errorName === 'NotAuthorizedException') {
        statusMessage = 'セッションが期限切れです。再度ログインしてください'
      } else if (errorName === 'InvalidParameterException') {
        statusMessage = '無効なパラメータです'
      } else if (errorName === 'TooManyRequestsException') {
        statusMessage =
          'リクエストが多すぎます。しばらく時間をおいてから再試行してください'
      }
    }

    const statusCode =
      error && typeof error === 'object' && 'statusCode' in error
        ? (error as { statusCode: number }).statusCode
        : 400

    throw createError({
      statusCode,
      statusMessage,
    })
  }
})
