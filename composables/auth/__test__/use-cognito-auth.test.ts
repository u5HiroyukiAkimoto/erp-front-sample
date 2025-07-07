/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { Mock } from 'vitest'
import {
  CognitoIdentityProviderClient,
  InitiateAuthCommand,
  RespondToAuthChallengeCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand,
} from '@aws-sdk/client-cognito-identity-provider'
import { useCognitoAuth } from '~/composables/auth/use-cognito-auth'
import type {
  LoginCredentials,
  NewPasswordCredentials,
  ForgotPasswordCredentials,
  ConfirmForgotPasswordCredentials,
} from '~/stores/auth/types'

// AWS SDKのモック
vi.mock('@aws-sdk/client-cognito-identity-provider', () => ({
  CognitoIdentityProviderClient: vi.fn(),
  InitiateAuthCommand: vi.fn(),
  RespondToAuthChallengeCommand: vi.fn(),
  ForgotPasswordCommand: vi.fn(),
  ConfirmForgotPasswordCommand: vi.fn(),
}))

// useRuntimeConfigのモック
const mockRuntimeConfig = {
  public: {
    awsRegion: 'ap-northeast-1',
    cognitoClientId: 'test-client-id',
  },
}

vi.mock('#app', () => ({
  useRuntimeConfig: () => mockRuntimeConfig,
}))

// モジュールスコープでuseRuntimeConfigをモック
vi.stubGlobal('useRuntimeConfig', () => mockRuntimeConfig)

// console.errorをモック化
const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

describe('useCognitoAuth', () => {
  let mockSend: Mock
  let cognitoAuth: ReturnType<typeof useCognitoAuth>

  beforeEach(() => {
    vi.clearAllMocks()

    // CognitoIdentityProviderClientのsendメソッドをモック化
    mockSend = vi.fn()
    ;(CognitoIdentityProviderClient as unknown as Mock).mockImplementation(
      () => ({
        send: mockSend,
      })
    )

    cognitoAuth = useCognitoAuth()
  })

  afterEach(() => {
    consoleSpy.mockClear()
  })

  describe('initiateAuth', () => {
    const mockCredentials: LoginCredentials = {
      username: 'test@example.com',
      password: 'password123',
    }

    it('正常なログインの場合、レスポンスを返す', async () => {
      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
          RefreshToken: 'mock-refresh-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.initiateAuth(mockCredentials)

      expect(result).toEqual(mockResponse)
      expect(InitiateAuthCommand).toHaveBeenCalledWith({
        AuthFlow: 'USER_PASSWORD_AUTH',
        ClientId: '',
        AuthParameters: {
          USERNAME: 'test@example.com',
          PASSWORD: 'password123',
        },
      })
      expect(mockSend).toHaveBeenCalledTimes(1)
    })

    it('チャレンジが必要な場合、チャレンジ情報を返す', async () => {
      const mockResponse = {
        ChallengeName: 'NEW_PASSWORD_REQUIRED',
        Session: 'mock-session',
        ChallengeParameters: {
          requiredAttributes: '[]',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.initiateAuth(mockCredentials)

      expect(result).toEqual(mockResponse)
    })

    it('認証エラーの場合、エラーをスローする', async () => {
      const mockError = new Error('NotAuthorizedException')
      mockError.name = 'NotAuthorizedException'
      mockSend.mockRejectedValueOnce(mockError)

      await expect(cognitoAuth.initiateAuth(mockCredentials)).rejects.toThrow(
        'NotAuthorizedException'
      )
      expect(consoleSpy).toHaveBeenCalledWith('Cognito login error:', mockError)
    })
  })

  describe('respondToAuthChallenge', () => {
    const mockCredentials: NewPasswordCredentials = {
      newPassword: 'NewPassword123!',
      userAttributes: {
        given_name: '太郎',
        family_name: '田中',
      },
    }

    it('チャレンジレスポンスが成功する場合', async () => {
      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
          RefreshToken: 'mock-refresh-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.respondToAuthChallenge(
        'NEW_PASSWORD_REQUIRED',
        'mock-session',
        mockCredentials,
        'test@example.com'
      )

      expect(result).toEqual(mockResponse)
      expect(RespondToAuthChallengeCommand).toHaveBeenCalledWith({
        ClientId: '',
        ChallengeName: 'NEW_PASSWORD_REQUIRED',
        Session: 'mock-session',
        ChallengeResponses: {
          USERNAME: 'test@example.com',
          NEW_PASSWORD: 'NewPassword123!',
          'userAttributes.given_name': '太郎',
          'userAttributes.family_name': '田中',
        },
      })
    })

    it('ユーザー属性がない場合でも正常に動作する', async () => {
      const credentialsWithoutAttributes: NewPasswordCredentials = {
        newPassword: 'NewPassword123!',
      }

      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
          RefreshToken: 'mock-refresh-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.respondToAuthChallenge(
        'NEW_PASSWORD_REQUIRED',
        'mock-session',
        credentialsWithoutAttributes,
        'test@example.com'
      )

      expect(result).toEqual(mockResponse)
      expect(RespondToAuthChallengeCommand).toHaveBeenCalledWith({
        ClientId: '',
        ChallengeName: 'NEW_PASSWORD_REQUIRED',
        Session: 'mock-session',
        ChallengeResponses: {
          USERNAME: 'test@example.com',
          NEW_PASSWORD: 'NewPassword123!',
        },
      })
    })

    it('チャレンジレスポンスでエラーが発生した場合', async () => {
      const mockError = new Error('InvalidPasswordException')
      mockError.name = 'InvalidPasswordException'
      mockSend.mockRejectedValueOnce(mockError)

      await expect(
        cognitoAuth.respondToAuthChallenge(
          'NEW_PASSWORD_REQUIRED',
          'mock-session',
          mockCredentials,
          'test@example.com'
        )
      ).rejects.toThrow('InvalidPasswordException')
      expect(consoleSpy).toHaveBeenCalledWith(
        'Cognito challenge response error:',
        mockError
      )
    })
  })

  describe('refreshAuthTokens', () => {
    it('トークンリフレッシュが成功する場合', async () => {
      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'new-access-token',
          IdToken: 'new-id-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.refreshAuthTokens('mock-refresh-token')

      expect(result).toEqual(mockResponse)
      expect(InitiateAuthCommand).toHaveBeenCalledWith({
        AuthFlow: 'REFRESH_TOKEN_AUTH',
        ClientId: '',
        AuthParameters: {
          REFRESH_TOKEN: 'mock-refresh-token',
        },
      })
    })

    it('トークンリフレッシュでエラーが発生した場合', async () => {
      const mockError = new Error('TokenExpiredException')
      mockError.name = 'TokenExpiredException'
      mockSend.mockRejectedValueOnce(mockError)

      await expect(
        cognitoAuth.refreshAuthTokens('invalid-refresh-token')
      ).rejects.toThrow('TokenExpiredException')
      expect(consoleSpy).toHaveBeenCalledWith(
        'Cognito token refresh error:',
        mockError
      )
    })
  })

  describe('forgotPassword', () => {
    const mockCredentials: ForgotPasswordCredentials = {
      username: 'test@example.com',
    }

    it('パスワードリセット申請が成功する場合', async () => {
      const mockResponse = {
        CodeDeliveryDetails: {
          Destination: 't***@e***.com',
          DeliveryMedium: 'EMAIL',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.forgotPassword(mockCredentials)

      expect(result).toEqual(mockResponse)
      expect(ForgotPasswordCommand).toHaveBeenCalledWith({
        ClientId: '',
        Username: 'test@example.com',
      })
    })

    it('パスワードリセット申請でエラーが発生した場合', async () => {
      const mockError = new Error('UserNotFoundException')
      mockError.name = 'UserNotFoundException'
      mockSend.mockRejectedValueOnce(mockError)

      await expect(cognitoAuth.forgotPassword(mockCredentials)).rejects.toThrow(
        'UserNotFoundException'
      )
      expect(consoleSpy).toHaveBeenCalledWith(
        'Cognito forgot password error:',
        mockError
      )
    })
  })

  describe('confirmForgotPassword', () => {
    const mockCredentials: ConfirmForgotPasswordCredentials = {
      username: 'test@example.com',
      confirmationCode: '123456',
      newPassword: 'NewPassword123!',
    }

    it('パスワードリセット確認が成功する場合', async () => {
      const mockResponse = {}

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.confirmForgotPassword(mockCredentials)

      expect(result).toEqual(mockResponse)
      expect(ConfirmForgotPasswordCommand).toHaveBeenCalledWith({
        ClientId: '',
        Username: 'test@example.com',
        ConfirmationCode: '123456',
        Password: 'NewPassword123!',
      })
    })

    it('パスワードリセット確認でエラーが発生した場合', async () => {
      const mockError = new Error('CodeMismatchException')
      mockError.name = 'CodeMismatchException'
      mockSend.mockRejectedValueOnce(mockError)

      await expect(
        cognitoAuth.confirmForgotPassword(mockCredentials)
      ).rejects.toThrow('CodeMismatchException')
      expect(consoleSpy).toHaveBeenCalledWith(
        'Cognito confirm forgot password error:',
        mockError
      )
    })
  })

  describe('extractTokensFromResponse', () => {
    it('完全な認証結果からトークンを抽出する', () => {
      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
          RefreshToken: 'mock-refresh-token',
        },
        $metadata: {},
      } as any

      const result = cognitoAuth.extractTokensFromResponse(mockResponse)

      expect(result).toEqual({
        accessToken: 'mock-access-token',
        idToken: 'mock-id-token',
        refreshToken: 'mock-refresh-token',
      })
    })

    it('RefreshTokenがない場合は空文字を設定する', () => {
      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
        },
        $metadata: {},
      } as any

      const result = cognitoAuth.extractTokensFromResponse(mockResponse)

      expect(result).toEqual({
        accessToken: 'mock-access-token',
        idToken: 'mock-id-token',
        refreshToken: '',
      })
    })

    it('必須トークンがない場合はnullを返す', () => {
      const responseWithoutAccessToken = {
        AuthenticationResult: {
          IdToken: 'mock-id-token',
        },
        $metadata: {},
      } as any

      const responseWithoutIdToken = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
        },
        $metadata: {},
      } as any

      const responseWithoutAuthResult = {
        $metadata: {},
      } as any

      expect(
        cognitoAuth.extractTokensFromResponse(responseWithoutAccessToken)
      ).toBeNull()
      expect(
        cognitoAuth.extractTokensFromResponse(responseWithoutIdToken)
      ).toBeNull()
      expect(
        cognitoAuth.extractTokensFromResponse(responseWithoutAuthResult)
      ).toBeNull()
    })
  })

  describe('formatCognitoError', () => {
    it('NotAuthorizedException（通常）', () => {
      const error = new Error('Incorrect username or password.')
      error.name = 'NotAuthorizedException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('ユーザー名またはパスワードが正しくありません')
    })

    it('NotAuthorizedException（メール変更エラー）', () => {
      const error = new Error('Cannot modify an already provided email')
      error.name = 'NotAuthorizedException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe(
        'メールアドレスは既に設定されているため変更できません'
      )
    })

    it('UserNotConfirmedException', () => {
      const error = new Error('User is not confirmed.')
      error.name = 'UserNotConfirmedException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('ユーザーが確認されていません')
    })

    it('PasswordResetRequiredException', () => {
      const error = new Error('Password reset required for the user')
      error.name = 'PasswordResetRequiredException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('パスワードのリセットが必要です')
    })

    it('UserNotFoundException', () => {
      const error = new Error('User does not exist.')
      error.name = 'UserNotFoundException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('このメールアドレスは登録されていません')
    })

    it('TooManyRequestsException', () => {
      const error = new Error('Too many requests')
      error.name = 'TooManyRequestsException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe(
        'リクエストが多すぎます。しばらく待ってから再試行してください'
      )
    })

    it('TooManyFailedAttemptsException', () => {
      const error = new Error('Too many failed attempts')
      error.name = 'TooManyFailedAttemptsException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('試行回数を超過しました。最初からやり直してください')
    })

    it('InvalidPasswordException', () => {
      const error = new Error('Password does not conform to policy')
      error.name = 'InvalidPasswordException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe(
        'パスワードが要件を満たしていません。8文字以上、大文字・小文字・数字を含めてください'
      )
    })

    it('InvalidParameterException', () => {
      const error = new Error('Invalid parameter')
      error.name = 'InvalidParameterException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('無効なメールアドレスです')
    })

    it('CodeMismatchException', () => {
      const error = new Error('Invalid verification code provided')
      error.name = 'CodeMismatchException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('確認コードが無効です')
    })

    it('ExpiredCodeException', () => {
      const error = new Error(
        'Invalid code provided, please request a code again.'
      )
      error.name = 'ExpiredCodeException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('確認コードが期限切れです')
    })

    it('LimitExceededException', () => {
      const error = new Error('Attempt limit exceeded')
      error.name = 'LimitExceededException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('制限を超えました')
    })

    it('ResourceNotFoundException', () => {
      const error = new Error('Resource not found')
      error.name = 'ResourceNotFoundException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('リソースが見つかりません')
    })

    it('__typeプロパティを使用する場合', () => {
      const error = new Error('Some error') as Error & { __type?: string }
      error.__type = 'UserNotFoundException'
      error.name = '' // nameプロパティを空にして__typeが使われるようにする

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('このメールアドレスは登録されていません')
    })

    it('未知のエラーコードの場合はデフォルトメッセージを返す', () => {
      const error = new Error('Unknown error')
      error.name = 'UnknownException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('Unknown error')
    })

    it('エラーメッセージがない場合はデフォルトメッセージを返す', () => {
      const error = new Error()
      error.name = 'UnknownException'

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('認証エラーが発生しました')
    })

    it('nameも__typeもない場合はUnknownErrorとして処理する', () => {
      const error = new Error('Some error message')

      const result = cognitoAuth.formatCognitoError(error)
      expect(result).toBe('Some error message')
    })
  })

  describe('エッジケース', () => {
    it('空のユーザー属性オブジェクトでも正常に動作する', async () => {
      const credentialsWithEmptyAttributes: NewPasswordCredentials = {
        newPassword: 'NewPassword123!',
        userAttributes: {},
      }

      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      const result = await cognitoAuth.respondToAuthChallenge(
        'NEW_PASSWORD_REQUIRED',
        'mock-session',
        credentialsWithEmptyAttributes,
        'test@example.com'
      )

      expect(result).toEqual(mockResponse)
      expect(RespondToAuthChallengeCommand).toHaveBeenCalledWith({
        ClientId: '',
        ChallengeName: 'NEW_PASSWORD_REQUIRED',
        Session: 'mock-session',
        ChallengeResponses: {
          USERNAME: 'test@example.com',
          NEW_PASSWORD: 'NewPassword123!',
        },
      })
    })

    it('複数のユーザー属性が正しく処理される', async () => {
      const credentialsWithMultipleAttributes: NewPasswordCredentials = {
        newPassword: 'NewPassword123!',
        userAttributes: {
          given_name: '太郎',
          family_name: '田中',
          phone_number: '+819012345678',
          'custom:department_id': 'DEP001',
        },
      }

      const mockResponse = {
        AuthenticationResult: {
          AccessToken: 'mock-access-token',
          IdToken: 'mock-id-token',
        },
      }

      mockSend.mockResolvedValueOnce(mockResponse)

      await cognitoAuth.respondToAuthChallenge(
        'NEW_PASSWORD_REQUIRED',
        'mock-session',
        credentialsWithMultipleAttributes,
        'test@example.com'
      )

      expect(RespondToAuthChallengeCommand).toHaveBeenCalledWith({
        ClientId: '',
        ChallengeName: 'NEW_PASSWORD_REQUIRED',
        Session: 'mock-session',
        ChallengeResponses: {
          USERNAME: 'test@example.com',
          NEW_PASSWORD: 'NewPassword123!',
          'userAttributes.given_name': '太郎',
          'userAttributes.family_name': '田中',
          'userAttributes.phone_number': '+819012345678',
          'userAttributes.custom:department_id': 'DEP001',
        },
      })
    })

    it('AuthenticationResultがundefinedの場合', () => {
      const responseWithUndefinedAuthResult = {
        AuthenticationResult: undefined,
        $metadata: {},
      } as any

      const result = cognitoAuth.extractTokensFromResponse(
        responseWithUndefinedAuthResult
      )
      expect(result).toBeNull()
    })
  })
})
