import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useOrderMergeStore } from '../index'
import type {
  OrderApiResponse,
  GetOrderResponseById,
} from '~/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

// useAuthenticatedFetchをモック化
const mockGet = vi.fn()

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => ({
    get: mockGet,
  }),
}))

describe('useOrderMergeStore', () => {
  let store: ReturnType<typeof useOrderMergeStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useOrderMergeStore()
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('ordersが空配列で初期化される', () => {
      expect(store.orders).toEqual([])
    })

    it('targetOrderがnullで初期化される', () => {
      expect(store.targetOrder).toBeNull()
    })

    it('sourceOrderがnullで初期化される', () => {
      expect(store.sourceOrder).toBeNull()
    })
  })

  describe('fetchOrders', () => {
    const mockApiResponse: OrderApiResponse[] = [
      {
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        site_code: 'SITE001',
        project_name: 'プロジェクトA',
        supplier_name: '建設株式会社',
        credits_count: 5,
        debits_count: 3,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: 2,
        code: 'ORD002',
        name: '大阪支社改修',
        site_code: 'SITE002',
        project_name: 'プロジェクトB',
        supplier_name: '改修工業',
        credits_count: 2,
        debits_count: 1,
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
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
        siteCode: 'SITE001',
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

      expect(store.orders).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchOrders()).rejects.toThrow('API Error')
    })
  })

  describe('fetchTargetOrder', () => {
    const mockOrderResponse: GetOrderResponseById = {
      id: 1,
      code: 'ORD001',
      name: '東京本社ビル建設',
      site: {
        id: 1,
        code: 'SITE001',
      },
      project: {
        id: 1,
        code: 'PROJECT001',
        name: 'プロジェクトA',
      },
      employee: {
        id: 1,
        last_name: '田中',
        first_name: '太郎',
        number: 1001,
        email: 'tanaka@example.com',
      },
      is_sb_related: false,
      order_status_id: 1,
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-02T00:00:00Z',
    }

    it('ターゲットオーダーを正常に取得・設定できる', async () => {
      mockGet.mockResolvedValue(mockOrderResponse)

      await store.fetchTargetOrder(1)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders/1')
      expect(store.targetOrder).toEqual({
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
      })
    })

    it('文字列IDでもターゲットオーダーを取得できる', async () => {
      mockGet.mockResolvedValue(mockOrderResponse)

      await store.fetchTargetOrder('1')

      expect(mockGet).toHaveBeenCalledWith('/v1/orders/1')
      expect(store.targetOrder).toEqual({
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Order not found')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchTargetOrder(1)).rejects.toThrow('Order not found')
    })
  })

  describe('fetchSourceOrder', () => {
    const mockOrderResponse: GetOrderResponseById = {
      id: 2,
      code: 'ORD002',
      name: '大阪支社改修',
      site: {
        id: 2,
        code: 'SITE002',
      },
      project: {
        id: 2,
        code: 'PROJECT002',
        name: 'プロジェクトB',
      },
      employee: {
        id: 2,
        last_name: '佐藤',
        first_name: '花子',
        number: 1002,
        email: 'sato@example.com',
      },
      is_sb_related: true,
      order_status_id: 2,
      created_at: '2024-02-01T00:00:00Z',
      updated_at: '2024-02-02T00:00:00Z',
    }

    it('ソースオーダーを正常に取得・設定できる', async () => {
      mockGet.mockResolvedValue(mockOrderResponse)

      await store.fetchSourceOrder(2)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders/2')
      expect(store.sourceOrder).toEqual({
        id: 2,
        code: 'ORD002',
        name: '大阪支社改修',
      })
    })

    it('文字列IDでもソースオーダーを取得できる', async () => {
      mockGet.mockResolvedValue(mockOrderResponse)

      await store.fetchSourceOrder('2')

      expect(mockGet).toHaveBeenCalledWith('/v1/orders/2')
      expect(store.sourceOrder).toEqual({
        id: 2,
        code: 'ORD002',
        name: '大阪支社改修',
      })
    })
  })

  describe('fetchOrdersFromSearch', () => {
    const mockApiResponse: OrderApiResponse[] = [
      {
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        site_code: 'SITE001',
        project_name: 'プロジェクトA',
        supplier_name: '建設株式会社',
        credits_count: 5,
        debits_count: 3,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
    ]

    it('検索条件でオーダー一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchConditions: SearchOrders = {
        code: 'ORD001',
        name: '東京本社',
        siteCode: 'SITE001',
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
          'site-code': 'SITE001',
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
        siteCode: '',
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

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Search API Error')
      mockGet.mockRejectedValue(mockError)
      const searchConditions: SearchOrders = {
        code: 'ORD001',
        name: '',
        siteCode: '',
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
})
