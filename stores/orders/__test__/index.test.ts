import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useOrderStore } from '~/stores/orders'
import type { OrderApiResponse } from '~/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useOrderStore', () => {
  let store: ReturnType<typeof useOrderStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useOrderStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchOrders', () => {
    const mockApiResponse: OrderApiResponse[] = [
      {
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        site_id: 'SITE001',
        project_name: 'プロジェクトA',
        supplier_name: '建設株式会社',
        credits_count: 5,
        debits_count: 3,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
        order_status_id: 1,
      },
      {
        id: 2,
        code: 'ORD002',
        name: '大阪支社改修',
        site_id: 'SITE002',
        project_name: 'プロジェクトB',
        supplier_name: '改修工業',
        credits_count: 2,
        debits_count: 1,
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
        order_status_id: 1,
      },
    ]

    it('クエリパラメータなしでオーダー一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchOrders()

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {},
      })
      expect(store.orders).toHaveLength(2)
      expect(store.orders[0]).toEqual({
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        siteId: 'SITE001',
        projectName: 'プロジェクトA',
        supplierName: '建設株式会社',
        creditsCount: 5,
        debitsCount: 3,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
    })

    it('クエリパラメータありでオーダー一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const query = {
        page: '1',
        limit: '10',
        code: 'ORD001',
      }

      await store.fetchOrders(query)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {
          page: '1',
          limit: '10',
          code: 'ORD001',
        },
      })
      expect(store.orders).toHaveLength(2)
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchOrders()

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {},
      })
      expect(store.orders).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchOrders()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {},
      })
    })
  })

  describe('fetchOrdersFromSearch', () => {
    const mockApiResponse: OrderApiResponse[] = [
      {
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        site_id: 'SITE001',
        project_name: 'プロジェクトA',
        supplier_name: '建設株式会社',
        credits_count: 5,
        debits_count: 3,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
        order_status_id: 1,
      },
    ]

    it('検索条件でオーダー一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchConditions: SearchOrders = {
        code: 'ORD001',
        name: '東京本社',
        siteId: 'SITE001',
        projectName: 'プロジェクトA',
        departmentId: '1',
        managerName: '田中太郎',
        constructionStatus: '進行中',
      }

      await store.fetchOrdersFromSearch(searchConditions)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {
          code: 'ORD001',
          name: '東京本社',
          'site-id': 'SITE001',
          'project-name': 'プロジェクトA',
          'department-id': '1',
          'manager-name': '田中太郎',
          'construction-status': '進行中',
        },
      })
      expect(store.orders).toHaveLength(1)
    })

    it('空の検索条件の場合は空のパラメータでAPIを呼び出す', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchConditions: SearchOrders = {
        code: '',
        name: '',
        siteId: '',
        projectName: '',
        departmentId: null,
        managerName: '',
        constructionStatus: '',
      }

      await store.fetchOrdersFromSearch(searchConditions)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {},
      })
      expect(store.orders).toHaveLength(1)
    })

    it('一部の検索条件のみ設定された場合は設定されたもののみパラメータに含める', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchConditions: SearchOrders = {
        code: 'ORD001',
        name: '',
        siteId: 'SITE001',
        projectName: '',
        departmentId: null,
        managerName: '',
        constructionStatus: '進行中',
      }

      await store.fetchOrdersFromSearch(searchConditions)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders', {
        params: {
          code: 'ORD001',
          'site-id': 'SITE001',
          'construction-status': '進行中',
        },
      })
      expect(store.orders).toHaveLength(1)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Search API Error')
      mockGet.mockRejectedValue(mockError)
      const searchConditions: SearchOrders = {
        code: 'ORD001',
        name: '',
        siteId: 'SITE001',
        projectName: '',
        departmentId: null,
        managerName: '',
        constructionStatus: '',
      }

      await expect(
        store.fetchOrdersFromSearch(searchConditions)
      ).rejects.toThrow('Search API Error')
    })
  })

  describe('初期状態', () => {
    it('ordersが空配列で初期化される', () => {
      expect(store.orders).toEqual([])
    })
  })
})
