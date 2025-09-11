import * as Nuxt from '#app/composables/router'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { ref } from 'vue'
import middleware from '../permissions.global'

// ===== モック定義 =====
const mockFetchUserPermissions = vi.fn()
const mockCanAccessPage = vi.fn(() => true)

// Auth store モック
const mockLogout = vi.fn(async () => {})
const mockIsLoggedIn = ref(true)

vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({
    isLoggedIn: mockIsLoggedIn,
    logout: mockLogout,
  }),
}))

// Permissions store モック
vi.mock('@/stores/permissions', () => ({
  usePermissionsStore: () => ({
    hasPermissions: ref(false),
    fetchUserPermissions: mockFetchUserPermissions,
    canAccessPage: mockCanAccessPage,
  }),
}))

// Snackbar store モック
const mockShowError = vi.fn()
vi.mock('@/stores/snackbar', () => ({
  useSnackbarStore: () => ({ showError: mockShowError }),
}))

// navigateTo / defineNuxtRouteMiddleware モック (先に定義)
const mockNavigateTo = vi.spyOn(Nuxt, 'navigateTo')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
vi.stubGlobal('defineNuxtRouteMiddleware', (fn: any) => fn)

interface MinimalRoute {
  path: string
}

// storeToRefs モック（Pinia風）
// 簡易 storeToRefs モック
vi.stubGlobal('storeToRefs', (store: Record<string, unknown>) => ({
  isLoggedIn: store.isLoggedIn,
  hasPermissions: store.hasPermissions,
}))

// ルート生成 util（ミドルウェアは path のみ参照）
const to = (path: string): MinimalRoute => ({ path })

// 実行ヘルパー
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const run = async (path: string) => (middleware as any)(to(path))

describe('permissions.global middleware', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    mockIsLoggedIn.value = true
  })

  it('ログインページはスキップされる', async () => {
    await run('/login')
    expect(mockFetchUserPermissions).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('未ログインなら何もしない', async () => {
    mockIsLoggedIn.value = false
    await run('/any')
    expect(mockFetchUserPermissions).not.toHaveBeenCalled()
  })

  it('権限取得成功でそのまま継続', async () => {
    mockFetchUserPermissions.mockResolvedValueOnce(undefined)
    await run('/transactions')
    expect(mockFetchUserPermissions).toHaveBeenCalledTimes(1)
    expect(mockShowError).not.toHaveBeenCalled()
    expect(mockNavigateTo).not.toHaveBeenCalled()
  })

  it('401 相当エラー時に logout しメッセージ表示 (status)', async () => {
    mockFetchUserPermissions.mockRejectedValueOnce({
      status: 401,
      message: 'Unauthorized',
    })
    await run('/')
    expect(mockLogout).toHaveBeenCalledTimes(1)
    expect(mockShowError).toHaveBeenCalledWith(
      expect.stringContaining('再ログイン')
    )
  })

  it('Failed to fetch エラー時に logout しメッセージ表示', async () => {
    mockFetchUserPermissions.mockRejectedValueOnce(new Error('Failed to fetch'))
    await run('/')
    expect(mockLogout).toHaveBeenCalledTimes(1)
    expect(mockShowError).toHaveBeenCalledWith(
      expect.stringContaining('再ログイン')
    )
  })

  it('一般エラー時は /login へリダイレクト', async () => {
    mockFetchUserPermissions.mockRejectedValueOnce(
      new Error('Some other error')
    )
    // 401 判定を避けるため canAccessPage を true のまま
    await run('/')
    expect(mockLogout).not.toHaveBeenCalled()
    expect(mockShowError).toHaveBeenCalledWith(
      expect.stringContaining('権限確認中にエラー')
    )
    expect(mockNavigateTo).toHaveBeenCalledWith('/login')
  })
})
