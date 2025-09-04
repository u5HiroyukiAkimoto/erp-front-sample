import * as Nuxt from '#app/composables/router'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import middleware from '../auth.global'

// ==== モック / セットアップ ====
const mockIsLoggedIn = ref(false)
const mockLoadFromCookies = vi.fn()

vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({
    // ミドルウェア内部で storeToRefs を使うので生の ref を提供
    isLoggedIn: mockIsLoggedIn,
    loadFromCookies: mockLoadFromCookies,
  }),
}))

// storeToRefs 簡易モック
vi.stubGlobal('storeToRefs', (store: Record<string, unknown>) => ({
  isLoggedIn: store.isLoggedIn,
}))

// defineNuxtRouteMiddleware はそのまま関数を返すモック
// eslint-disable-next-line @typescript-eslint/no-explicit-any
vi.stubGlobal('defineNuxtRouteMiddleware', (fn: any) => fn)

// navigateTo 監視
const mockNavigateTo = vi.spyOn(Nuxt, 'navigateTo')

// 最小 Route オブジェクト
interface MinimalRoute {
  path: string
}
// 実行ヘルパー

const run = async (path: string) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (middleware as any)({ path } as MinimalRoute)

describe('auth.global middleware', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockIsLoggedIn.value = false
  })

  it('ログインページは認証チェックをスキップ', async () => {
    await run('/login')
    expect(mockLoadFromCookies).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('パスワードリセットページは認証チェックをスキップ', async () => {
    await run('/login/reset/abcdef')
    expect(mockLoadFromCookies).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('既にログイン済なら loadFromCookies を呼ばない', async () => {
    mockIsLoggedIn.value = true
    await run('/any')
    expect(mockLoadFromCookies).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('未ログイン -> loadFromCookies 成功し isLoggedIn が true になればリダイレクトしない', async () => {
    mockLoadFromCookies.mockImplementationOnce(async () => {
      mockIsLoggedIn.value = true
    })
    await run('/dashboard')
    expect(mockLoadFromCookies).toHaveBeenCalledTimes(1)
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('未ログイン -> loadFromCookies 実行後も未ログインなら /login へ', async () => {
    mockLoadFromCookies.mockResolvedValueOnce(undefined) // isLoggedIn を変更しない
    await run('/projects')
    expect(mockLoadFromCookies).toHaveBeenCalledTimes(1)
    expect(mockNavigateTo).toHaveBeenCalledWith('/login')
  })

  it('loadFromCookies 失敗時も /login へリダイレクト', async () => {
    mockLoadFromCookies.mockRejectedValueOnce(new Error('cookie load failed'))
    await run('/reports')
    expect(mockLoadFromCookies).toHaveBeenCalledTimes(1)
    expect(mockNavigateTo).toHaveBeenCalledWith('/login')
  })
})
