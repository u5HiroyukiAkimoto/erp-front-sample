/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { jwtDecode } from 'jwt-decode'
import { useAuthStore } from '~/stores/auth'
import type { AuthTokens } from '~/stores/auth/types'

// jwt-decodeのモック
vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn(),
}))

// useCognitoAuthのモック
const mockUseCognitoAuth = {
  initiateAuth: vi.fn(),
  refreshAuthTokens: vi.fn(),
  respondToAuthChallenge: vi.fn(),
  extractTokensFromResponse: vi.fn(),
  forgotPassword: vi.fn(),
  confirmForgotPassword: vi.fn(),
}

vi.mock('~/composables/auth/use-cognito-auth', () => ({
  useCognitoAuth: () => mockUseCognitoAuth,
}))

// useCookieのモック
const mockCookieValue = ref(null)
const mockUseCookie = vi.fn(() => ({
  value: mockCookieValue,
}))
vi.stubGlobal('useCookie', mockUseCookie)

// useRuntimeConfigのモック
const mockRuntimeConfig = {
  public: {
    awsRegion: 'ap-northeast-1',
    cognitoClientId: 'test-client-id',
  },
}
vi.stubGlobal('useRuntimeConfig', () => mockRuntimeConfig)

// console.errorをモック化
vi.spyOn(console, 'error').mockImplementation(() => {})

describe('useAuthStore - Cookie MaxAge Calculation', () => {
  let store: ReturnType<typeof useAuthStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useAuthStore()
    vi.clearAllMocks()
    mockCookieValue.value = null
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('calculateCookieMaxAge', () => {
    it('有効なJWTトークンから正しい有効期限を計算する', () => {
      const futureExp = Math.floor(Date.now() / 1000) + 3600 // 1時間後
      const mockDecoded = { exp: futureExp }
      ;(jwtDecode as any).mockReturnValue(mockDecoded)

      // privateメソッドにアクセスするためのテスト用ヘルパー
      const testToken = 'valid.jwt.token'
      const result = (store as any).calculateCookieMaxAge(testToken)

      expect(result).toBe(3600) // 1時間（秒）
      expect(jwtDecode).toHaveBeenCalledWith(testToken)
    })

    it('過去のexp値の場合は最小値（60秒）を返す', () => {
      const pastExp = Math.floor(Date.now() / 1000) - 100 // 100秒前
      const mockDecoded = { exp: pastExp }
      ;(jwtDecode as any).mockReturnValue(mockDecoded)

      const testToken = 'expired.jwt.token'
      const result = (store as any).calculateCookieMaxAge(testToken)

      expect(result).toBe(60) // 最小値60秒
    })

    it('非常に長いexp値の場合は最大値（30日）を返す', () => {
      const farFutureExp = Math.floor(Date.now() / 1000) + 60 * 24 * 60 * 60 // 60日後
      const mockDecoded = { exp: farFutureExp }
      ;(jwtDecode as any).mockReturnValue(mockDecoded)

      const testToken = 'long.jwt.token'
      const result = (store as any).calculateCookieMaxAge(testToken)

      expect(result).toBe(30 * 24 * 60 * 60) // 最大値30日
    })

    it('無効なJWTトークンの場合はデフォルト値（1時間）を返す', () => {
      ;(jwtDecode as any).mockImplementation(() => {
        throw new Error('Invalid token')
      })

      const testToken = 'invalid.jwt.token'
      const result = (store as any).calculateCookieMaxAge(testToken)

      expect(result).toBe(60 * 60) // デフォルト1時間
    })

    it('exp値が存在しないJWTの場合はデフォルト値を返す', () => {
      const mockDecoded = { sub: 'user123' } // expが存在しない
      ;(jwtDecode as any).mockReturnValue(mockDecoded)

      const testToken = 'no.exp.token'
      const result = (store as any).calculateCookieMaxAge(testToken)

      expect(result).toBe(60 * 60) // デフォルト1時間
    })
  })

  describe('setAuthTokens with dynamic maxAge', () => {
    it('各トークンのexp値に基づいて異なるmaxAgeでCookieを設定する', async () => {
      const now = Math.floor(Date.now() / 1000)
      const mockTokens: AuthTokens = {
        accessToken: 'access.token.here',
        idToken: 'id.token.here',
        refreshToken: 'refresh.token.here',
      }

      // アクセストークンのデコード結果（1時間後）
      const accessDecoded = { exp: now + 3600 }

      // IDトークンのデコードも必要（setAuthTokensでユーザー情報設定のため）
      const userDecoded = {
        sub: 'user-123',
        email: 'test@example.com',
        email_verified: true,
        given_name: 'Test',
        family_name: 'User',
        'custom:department_id': 'dept-1',
        exp: now + 3600,
      }

      ;(jwtDecode as any).mockImplementation((token: string) => {
        if (token === mockTokens.accessToken) return accessDecoded
        if (token === mockTokens.idToken) return userDecoded
        throw new Error('Unknown token')
      })

      const mockCookieInstances = {
        access: { value: null },
        id: { value: null },
        refresh: { value: null },
      }

      ;(mockUseCookie as any).mockImplementation(
        (name: string, options: any) => {
          if (name === 'access_token') {
            expect(options.maxAge).toBe(3600) // 1時間
            return mockCookieInstances.access
          }
          if (name === 'id_token') {
            expect(options.maxAge).toBe(3600) // 1時間
            return mockCookieInstances.id
          }
          if (name === 'refresh_token') {
            expect(options.maxAge).toBe(30 * 24 * 60 * 60) // 30日
            return mockCookieInstances.refresh
          }
          return { value: null }
        }
      )

      await store.setAuthTokens(mockTokens)

      expect(mockCookieInstances.access.value).toBe(mockTokens.accessToken)
      expect(mockCookieInstances.id.value).toBe(mockTokens.idToken)
      expect(mockCookieInstances.refresh.value).toBe(mockTokens.refreshToken)
    })

    it('無効なトークンの場合はデフォルトのmaxAgeでCookieを設定する', async () => {
      const mockTokens: AuthTokens = {
        accessToken: 'invalid.access.token',
        idToken: 'invalid.id.token',
        refreshToken: 'refresh.token.here',
      }

      const userDecoded = {
        sub: 'user-123',
        email: 'test@example.com',
        email_verified: true,
        given_name: 'Test',
        family_name: 'User',
        'custom:department_id': 'dept-1',
        exp: Math.floor(Date.now() / 1000) + 3600,
      }

      ;(jwtDecode as any).mockImplementation((token: string) => {
        if (token === mockTokens.idToken) return userDecoded
        // アクセストークンは無効なので例外を投げる
        throw new Error('Invalid token')
      })

      const mockCookieInstances = {
        access: { value: null },
        id: { value: null },
        refresh: { value: null },
      }

      ;(mockUseCookie as any).mockImplementation(
        (name: string, options: any) => {
          if (name === 'access_token') {
            expect(options.maxAge).toBe(60 * 60) // デフォルト1時間
            return mockCookieInstances.access
          }
          if (name === 'id_token') {
            expect(options.maxAge).toBe(3600) // IDトークンの有効期限
            return mockCookieInstances.id
          }
          if (name === 'refresh_token') {
            expect(options.maxAge).toBe(30 * 24 * 60 * 60) // 30日
            return mockCookieInstances.refresh
          }
          return { value: null }
        }
      )

      await store.setAuthTokens(mockTokens)

      expect(mockCookieInstances.access.value).toBe(mockTokens.accessToken)
      expect(mockCookieInstances.id.value).toBe(mockTokens.idToken)
      expect(mockCookieInstances.refresh.value).toBe(mockTokens.refreshToken)
    })
  })
})
