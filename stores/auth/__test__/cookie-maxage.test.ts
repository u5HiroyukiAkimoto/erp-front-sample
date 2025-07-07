/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { jwtDecode } from 'jwt-decode'
import { useAuthStore } from '~/stores/auth'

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
    it('calculateCookieMaxAge関数の基本動作を確認', () => {
      const now = Math.floor(Date.now() / 1000)

      // 正常な1時間後のトークン
      const validToken = 'valid.token'
      const validDecoded = { exp: now + 3600 }
      ;(jwtDecode as any).mockReturnValue(validDecoded)

      const result = store.calculateCookieMaxAge(validToken)
      expect(result).toBe(3600) // 1時間

      // 30日を超える長期間のトークン
      const longToken = 'long.token'
      const longDecoded = { exp: now + 60 * 24 * 60 * 60 } // 60日後
      ;(jwtDecode as any).mockReturnValue(longDecoded)

      const longResult = store.calculateCookieMaxAge(longToken)
      expect(longResult).toBe(30 * 24 * 60 * 60) // 最大30日でクランプ

      // 期限切れトークン
      const expiredToken = 'expired.token'
      const expiredDecoded = { exp: now - 100 } // 100秒前
      ;(jwtDecode as any).mockReturnValue(expiredDecoded)

      const expiredResult = store.calculateCookieMaxAge(expiredToken)
      expect(expiredResult).toBe(60) // 最小1分
    })

    it('無効なトークンに対するフォールバック動作を確認', () => {
      // 無効なJWTトークンの場合
      ;(jwtDecode as any).mockImplementation(() => {
        throw new Error('Invalid token')
      })

      const invalidResult = store.calculateCookieMaxAge('invalid.token')
      expect(invalidResult).toBe(60 * 60) // デフォルト1時間

      // exp値が存在しないトークン
      const noExpDecoded = { sub: 'user123' } // expが存在しない
      ;(jwtDecode as any).mockReturnValue(noExpDecoded)

      const noExpResult = store.calculateCookieMaxAge('no.exp.token')
      expect(noExpResult).toBe(60 * 60) // デフォルト1時間
    })
  })
})
