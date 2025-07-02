import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
} from '@aws-sdk/client-cognito-identity-provider'

interface RefreshRequestBody {
  refreshToken: string
}

export default defineEventHandler(async (event) => {
  if (event.node.req.method !== 'POST') {
    throw createError({
      statusCode: 405,
      statusMessage: 'Method Not Allowed',
    })
  }

  try {
    const body = await readBody<RefreshRequestBody>(event)
    const { refreshToken } = body

    if (!refreshToken) {
      throw createError({
        statusCode: 400,
        statusMessage: 'リフレッシュトークンは必須です',
      })
    }

    const config = useRuntimeConfig()

    const client = new CognitoIdentityProviderClient({
      region: config.public.awsRegion as string,
    })

    const command = new InitiateAuthCommand({
      AuthFlow: 'REFRESH_TOKEN_AUTH',
      ClientId: config.public.cognitoClientId as string,
      AuthParameters: {
        REFRESH_TOKEN: refreshToken,
      },
    })

    const response = await client.send(command)

    // 認証成功の場合
    if (response.AuthenticationResult) {
      return {
        tokens: {
          accessToken: response.AuthenticationResult.AccessToken,
          idToken: response.AuthenticationResult.IdToken,
          // リフレッシュトークンは新しく発行されない場合があるので、既存のものを使用
          refreshToken:
            response.AuthenticationResult.RefreshToken || refreshToken,
        },
      }
    }

    throw createError({
      statusCode: 500,
      statusMessage: '予期しないレスポンス',
    })
  } catch (error: unknown) {
    console.error('トークンリフレッシュエラー:', error)

    // Cognitoのエラーメッセージを日本語化
    let statusMessage = 'トークンのリフレッシュに失敗しました'

    if (error && typeof error === 'object' && 'name' in error) {
      const errorName = (error as { name: string }).name

      if (errorName === 'NotAuthorizedException') {
        statusMessage =
          'リフレッシュトークンが無効です。再度ログインしてください'
      } else if (errorName === 'TokenValidationException') {
        statusMessage = 'トークンが無効です'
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
