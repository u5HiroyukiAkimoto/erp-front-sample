import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useOrderEditStore, initialOrdersFormData } from '~/stores/orders/edit'
import type { GetOrderResponseById } from '~/stores/orders/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockPut = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
  post: mockPost,
  put: mockPut,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useOrderEditStore', () => {
  let store: ReturnType<typeof useOrderEditStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useOrderEditStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('orderが初期値で初期化される', () => {
      expect(store.order).toEqual(initialOrdersFormData)
    })
  })

  describe('resetOrder', () => {
    it('orderを初期値にリセットできる', () => {
      // orderの値を変更
      store.order.code = 'TEST001'
      store.order.name = 'テストオーダー'
      store.order.siteId = 'SITE001'

      // リセット実行
      store.resetOrder()

      expect(store.order).toEqual(initialOrdersFormData)
    })
  })

  describe('getOrderById', () => {
    const mockApiResponse: GetOrderResponseById = {
      id: 1,
      code: 'ORD001',
      name: '東京本社ビル建設',
      site_id: 'SITE001',
      project: {
        id: 1,
        code: 'PROJ001',
        name: 'プロジェクトA',
      },
      is_sb_related: true,
      order_status_id: 2,
      employee: {
        id: 1,
        last_name: '田中',
        first_name: '太郎',
        number: 1001,
        email: 'tanaka@example.com',
      },
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-02T00:00:00Z',
      expected_acceptance_date: '2024/03',
      is_inventory: true,
    }

    it('指定されたIDのオーダーを取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const orderId = 1

      await store.getOrderById(orderId)

      expect(mockGet).toHaveBeenCalledWith('/v1/orders/1')
      expect(store.order).toEqual({
        id: 1,
        code: 'ORD001',
        name: '東京本社ビル建設',
        siteId: 'SITE001',
        projectId: 1,
        employeeId: 1,
        projectCode: 'PROJ001',
        projectName: 'プロジェクトA',
        isSbRelated: true,
        constructionStatusId: 2,
        managerName: '田中 太郎',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
        acceptancePlannedMonth: '2024/03',
        isInventory: true,
      })
    })

    it('siteが空文字、projectがnullの場合も正しく処理できる', async () => {
      const mockResponseWithoutSiteProject: GetOrderResponseById = {
        id: 2,
        code: 'ORD002',
        name: 'テストオーダー',
        site_id: '',
        project: {
          id: 1,
          code: 'PROJ001',
          name: 'デフォルトプロジェクト',
        },
        is_sb_related: false,
        order_status_id: 1,
        employee: {
          id: 1,
          last_name: '佐藤',
          first_name: '花子',
          number: 1002,
          email: 'sato@example.com',
        },
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
        expected_acceptance_date: '2024-03',
        is_inventory: true,
      }
      mockGet.mockResolvedValue(mockResponseWithoutSiteProject)

      await store.getOrderById(2)

      expect(store.order).toEqual({
        id: 2,
        code: 'ORD002',
        name: 'テストオーダー',
        employeeId: 1,
        siteId: '',
        projectId: 1,
        projectCode: 'PROJ001',
        projectName: 'デフォルトプロジェクト',
        isSbRelated: false,
        constructionStatusId: 1,
        managerName: '佐藤 花子',
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-02T00:00:00Z',
        acceptancePlannedMonth: '2024/03',
        isInventory: true,
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Order not found')
      mockGet.mockRejectedValue(mockError)

      await expect(store.getOrderById(999)).rejects.toThrow('Order not found')
      expect(mockGet).toHaveBeenCalledWith('/v1/orders/999')
    })
  })

  describe('postOrder', () => {
    it('新規オーダーを作成できる', async () => {
      mockPost.mockResolvedValue({})

      // orderの値を設定
      store.order.code = 'NEW001'
      store.order.name = '新規オーダー'
      store.order.siteId = 'SITE001'
      store.order.projectId = 2
      store.order.constructionStatusId = 1
      store.order.isSbRelated = true

      await store.postOrder()

      expect(mockPost).toHaveBeenCalledWith('/v1/orders', {
        code: 'NEW001',
        employee_id: 0,
        name: '新規オーダー',
        site_id: 'SITE001',
        project_id: 2,
        order_status_id: 1,
        is_sb_related: true,
        expected_acceptance_date: null,
        is_inventory: false,
      })
    })

    it('未設定の値はデフォルト値で送信される', async () => {
      mockPost.mockResolvedValue({})

      // 一部の値のみ設定
      store.order.code = 'MINIMAL001'
      store.order.name = 'ミニマルオーダー'

      await store.postOrder()

      expect(mockPost).toHaveBeenCalledWith('/v1/orders', {
        code: 'MINIMAL001',
        name: 'ミニマルオーダー',
        site_id: '',
        employee_id: 0,
        project_id: 0,
        order_status_id: 1,
        is_sb_related: false,
        expected_acceptance_date: null,
        is_inventory: false,
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Create order failed')
      mockPost.mockRejectedValue(mockError)

      await expect(store.postOrder()).rejects.toThrow('Create order failed')
    })
  })

  describe('putOrder', () => {
    it('既存オーダーを更新できる', async () => {
      mockPut.mockResolvedValue({})

      // orderの値を設定
      store.order.code = 'UPD001'
      store.order.name = '更新オーダー'
      store.order.siteId = 'SITE001'
      store.order.projectId = 4
      store.order.constructionStatusId = 2
      store.order.isSbRelated = false

      await store.putOrder(1)

      expect(mockPut).toHaveBeenCalledWith('/v1/orders/1', {
        code: 'UPD001',
        name: '更新オーダー',
        employee_id: 0,
        site_id: 'SITE001',
        project_id: 4,
        order_status_id: 2,
        is_sb_related: false,
        expected_acceptance_date: null,
        is_inventory: false,
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Update order failed')
      mockPut.mockRejectedValue(mockError)

      await expect(store.putOrder(1)).rejects.toThrow('Update order failed')
    })
  })
})
