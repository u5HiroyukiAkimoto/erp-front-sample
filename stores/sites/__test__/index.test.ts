import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSiteStore } from '~/stores/sites'
import type { SiteApiResponse } from '~/stores/sites/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useSiteStore', () => {
  let store: ReturnType<typeof useSiteStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useSiteStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchSites', () => {
    const mockApiResponse: SiteApiResponse[] = [
      {
        id: '1',
        code: 'SITE001',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: '2',
        code: 'SITE002',
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
      },
    ]

    it('サイト一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchSites()

      expect(mockGet).toHaveBeenCalledWith('/v1/sites')
      expect(store.sites).toHaveLength(2)
      expect(store.sites[0]).toEqual({
        id: 1,
        code: 'SITE001',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
      expect(store.sites[1]).toEqual({
        id: 2,
        code: 'SITE002',
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-02T00:00:00Z',
      })
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchSites()

      expect(mockGet).toHaveBeenCalledWith('/v1/sites')
      expect(store.sites).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchSites()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/sites')
    })

    it('複数回fetchSitesを呼び出した場合、最新のデータでsitesが更新される', async () => {
      // 最初の呼び出し
      mockGet.mockResolvedValueOnce(mockApiResponse)
      await store.fetchSites()
      expect(store.sites).toHaveLength(2)

      // 2回目の呼び出し（異なるデータ）
      const newMockResponse: SiteApiResponse[] = [
        {
          id: '3',
          code: 'SITE003',
          created_at: '2024-03-01T00:00:00Z',
          updated_at: '2024-03-01T00:00:00Z',
        },
      ]
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.fetchSites()

      expect(store.sites).toHaveLength(1)
      expect(store.sites[0]).toEqual({
        id: 3,
        code: 'SITE003',
        createdAt: '2024-03-01T00:00:00Z',
        updatedAt: '2024-03-01T00:00:00Z',
      })
    })
  })

  describe('初期状態', () => {
    it('sitesが空配列で初期化される', () => {
      expect(store.sites).toEqual([])
    })
  })
})
