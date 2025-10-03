import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useReportStore } from '~/stores/reports'
import type { GetReportsApiResponse } from '~/stores/reports/types/api'
import type { SearchConditions } from '@/components/containers/reports/types/search'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockDelete = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
  post: mockPost,
  delete: mockDelete,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

// useReportsSearchQueryのモック
const mockQueryExtraction = vi.fn()
const mockUseReportsSearchQuery = {
  queryExtraction: mockQueryExtraction,
}

vi.mock('~/composables/reports/use-search-query', () => ({
  useReportsSearchQuery: () => mockUseReportsSearchQuery,
}))

describe('useReportStore', () => {
  let store: ReturnType<typeof useReportStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useReportStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchReport', () => {
    const mockApiResponse: GetReportsApiResponse[] = [
      {
        id: 1,
        order: {
          code: 'ORD001',
          employee_id: 123,
          id: 1,
          is_sb_related: false,
          name: '東京本社ビル建設',
          order_status_id: 1,
          project: {
            id: 1,
            name: '',
            code: '',
          },
          project_id: 100,
          site_id: 'SITE001',
          expected_acceptance_date: null,
        },
        sales_amount: 1000000,
        outsourcing_cost: 200000,
        outsourcing_cumulative: 300000,
        outsourcing_unpaid: 100000,
        material_cost: 150000,
        material_cumulative: 250000,
        material_unpaid: 50000,
        recording_date: '2024-01-01',
        profit_margin: 65.0,
        is_done: false,
        remarks: 'テスト備考',
        expected_acceptance_date: '2024-01-15',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: 2,
        order: {
          code: 'ORD002',
          employee_id: 456,
          id: 2,
          is_sb_related: true,
          name: '大阪支社改修',
          order_status_id: 2,
          project_id: 200,
          project: {
            id: 2,
            name: '',
            code: '',
          },
          site_id: 'SITE002',
          expected_acceptance_date: null,
        },
        sales_amount: 0,
        outsourcing_cost: 100000,
        outsourcing_cumulative: 400000,
        outsourcing_unpaid: 200000,
        material_cost: 80000,
        material_cumulative: 320000,
        material_unpaid: 120000,
        recording_date: '2024-02-01',
        profit_margin: 45.0,
        is_done: true,
        remarks: 'テスト備考2',
        expected_acceptance_date: '2024-02-20',
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
      },
    ]

    it('クエリパラメータなしでレポート一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchReport()

      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: {},
      })
      expect(store.reports).toHaveLength(2)
      expect(store.reports[0]).toEqual({
        id: 1,
        orderCode: 'ORD001',
        orderEmployeeId: 123,
        orderId: 1,
        orderIsSbRelated: false,
        orderName: '東京本社ビル建設',
        orderStatusId: 1,
        orderProjectId: 100,
        projectId: 1,
        projectCode: '',
        projectName: '',
        orderSiteId: 'SITE001',
        salesAmount: 1000000,
        outsourcingCost: 200000,
        outsourcingCumulative: 300000,
        outsourcingUnpaid: 100000,
        materialCost: 150000,
        materialCumulative: 250000,
        materialUnpaid: 50000,
        recordingDate: '2024-01-01',
        profitMargin: 65.0,
        isDone: false,
        remarks: 'テスト備考',
        scheduledInspectionDate: '',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
    })

    it('クエリパラメータありでレポート一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const query = {
        'recording-date': '2024-01',
        'order-code': 'ORD001',
        'site-id': 'SITE001',
        'is-done': 'false',
      }

      await store.fetchReport(query)

      expect(mockQueryExtraction).toHaveBeenCalledWith(
        query,
        {
          recordingDate: 'recording-date',
          orderCode: 'order-code',
          siteId: 'site-id',
          isDone: 'is-done',
          scheduledInspectionStart: 'scheduled-inspection-start',
          scheduledInspectionEnd: 'scheduled-inspection-end',
        },
        {}
      )
      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: {},
      })
      expect(store.reports).toHaveLength(2)
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('API Error')
      mockGet.mockRejectedValue(error)

      await expect(store.fetchReport()).rejects.toThrow('API Error')
    })
  })

  describe('fetchReportsFromSearch', () => {
    const mockApiResponse: GetReportsApiResponse[] = [
      {
        id: 1,
        order: {
          code: 'ORD001',
          employee_id: 123,
          id: 1,
          is_sb_related: false,
          name: '東京本社ビル建設',
          order_status_id: 1,
          project_id: 100,
          project: {
            id: 1,
            name: '',
            code: '',
          },
          site_id: 'SITE001',
          expected_acceptance_date: '2024-01-15',
        },
        sales_amount: 1000000,
        outsourcing_cost: 200000,
        outsourcing_cumulative: 300000,
        outsourcing_unpaid: 100000,
        material_cost: 150000,
        material_cumulative: 250000,
        material_unpaid: 50000,
        recording_date: '2024-01-01',
        profit_margin: 65.0,
        is_done: false,
        remarks: 'テスト備考',
        expected_acceptance_date: '2024-01-15',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
    ]

    it('検索条件からレポート一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2024-01-01'),
        orderCode: 'ORD001',
        siteId: 'SITE001',
        isDone: false,
      }

      await store.fetchReportsFromSearch(searchConditions)

      expect(mockQueryExtraction).toHaveBeenCalledWith(
        searchConditions,
        {
          recordingDate: 'recording-date',
          orderCode: 'order-code',
          siteId: 'site-id',
          isDone: 'is-done',
          scheduledInspectionStart: 'scheduled-inspection-start',
          scheduledInspectionEnd: 'scheduled-inspection-end',
        },
        {}
      )
      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: {},
      })
      expect(store.reports).toHaveLength(1)
      expect(store.reports[0].orderCode).toBe('ORD001')
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Search API Error')
      mockGet.mockRejectedValue(error)
      const searchConditions: SearchConditions = {
        recordingDate: new Date('2024-01-01'),
        orderCode: 'ORD001',
        siteId: 'SITE001',
        isDone: false,
      }

      await expect(
        store.fetchReportsFromSearch(searchConditions)
      ).rejects.toThrow('Search API Error')
    })
  })

  describe('selectedRecords', () => {
    it('初期状態では選択されたアイテムが空である', () => {
      expect(store.selectedRecords).toEqual([])
    })

    it('選択されたアイテムを設定できる', () => {
      store.selectedRecords = [1, 2, 3]
      expect(store.selectedRecords).toEqual([1, 2, 3])
    })
  })

  describe('resetSelectedRecords', () => {
    it('選択されたアイテムをリセットできる', () => {
      store.selectedRecords = [1, 2, 3]
      store.resetSelectedRecords()
      expect(store.selectedRecords).toEqual([])
    })
  })

  describe('postCompletionReport', () => {
    it('完成報告を送信できる', async () => {
      store.selectedRecords = [1, 2, 3]
      mockPost.mockResolvedValue({})

      await store.postCompletionReport()

      expect(mockPost).toHaveBeenCalledWith('/v1/finances/complete', {
        finance_ids: [1, 2, 3],
      })
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Post API Error')
      mockPost.mockRejectedValue(error)
      store.selectedRecords = [1, 2, 3]

      await expect(store.postCompletionReport()).rejects.toThrow(
        'Post API Error'
      )
    })
  })

  describe('deleteCompletionReport', () => {
    it('完成報告を削除できる', async () => {
      store.selectedRecords = [1, 2, 3]
      mockDelete.mockResolvedValue({})

      await store.deleteCompletionReport()

      expect(mockDelete).toHaveBeenCalledWith('/v1/finances/complete', {
        finance_ids: [1, 2, 3],
      })
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Delete API Error')
      mockDelete.mockRejectedValue(error)
      store.selectedRecords = [1, 2, 3]

      await expect(store.deleteCompletionReport()).rejects.toThrow(
        'Delete API Error'
      )
    })
  })
})
