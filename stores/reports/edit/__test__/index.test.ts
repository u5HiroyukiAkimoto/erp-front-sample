import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useReportEditStore } from '~/stores/reports/edit'
import type { GetConstructionFinancialApiResponse } from '~/stores/reports/edit/types/api'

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

describe('useReportEditStore', () => {
  let store: ReturnType<typeof useReportEditStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useReportEditStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('constructionFinancial が空配列で初期化される', () => {
      expect(store.constructionFinancial).toEqual([])
    })

    it('hasRecords が false である', () => {
      expect(store.hasRecords).toBe(false)
    })

    it('hasSourceRecords が false である', () => {
      expect(store.hasSourceRecords).toBe(false)
    })

    it('hasProcessedRecords が false である', () => {
      expect(store.hasProcessedRecords).toBe(false)
    })

    it('hasCompletedSourceRecords が false である', () => {
      expect(store.hasCompletedSourceRecords).toBe(false)
    })
  })

  describe('fetchConstructionFinancial', () => {
    const mockApiResponse: GetConstructionFinancialApiResponse = [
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
          site_id: 'SITE001',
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
          site_id: 'SITE002',
        },
        sales_amount: 0,
        outsourcing_cost: 100000,
        outsourcing_cumulative: 400000,
        outsourcing_unpaid: 200000,
        material_cost: 80000,
        material_cumulative: 320000,
        material_unpaid: 120000,
        recording_date: '2024-02-01',
        profit_margin: 0, // WIPになるように差益0
        is_done: true,
        remarks: 'テスト備考2',
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
      },
    ]

    it('パラメータなしで完成未成レポートデータを取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      const result = await store.fetchConstructionFinancial()

      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: {},
      })
      expect(store.constructionFinancial).toHaveLength(2)
      expect(result).toHaveLength(2)
      expect(store.constructionFinancial[0]).toEqual({
        id: 1,
        orderCode: 'ORD001',
        orderEmployeeId: 123,
        orderId: 1,
        orderIsSbRelated: false,
        orderName: '東京本社ビル建設',
        orderStatusId: 1,
        orderProjectId: 100,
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
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
    })

    it('orderIdパラメータありで完成未成レポートデータを取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchConstructionFinancial({ orderId: '1' })

      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: { 'order-id': '1' },
      })
      expect(store.constructionFinancial).toHaveLength(2)
    })

    it('年月パラメータありで完成未成レポートデータを取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchConstructionFinancial({ year: '2024', month: '01' })

      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: { 'recording-date': '2024-01-01' },
      })
      expect(store.constructionFinancial).toHaveLength(2)
    })

    it('全パラメータありで完成未成レポートデータを取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchConstructionFinancial({
        orderId: '1',
        year: '2024',
        month: '01',
      })

      expect(mockGet).toHaveBeenCalledWith('/v1/finances', {
        params: {
          'order-id': '1',
          'recording-date': '2024-01-01',
        },
      })
      expect(store.constructionFinancial).toHaveLength(2)
    })

    it('API エラーが発生した場合、エラーがログに出力され再スローされる', async () => {
      const error = new Error('API Error')
      mockGet.mockRejectedValue(error)
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

      await expect(store.fetchConstructionFinancial()).rejects.toThrow(
        'API Error'
      )

      expect(consoleSpy).toHaveBeenCalledWith(
        '完成未成レポートの取得に失敗しました:',
        error
      )
      consoleSpy.mockRestore()
    })
  })

  describe('computedプロパティ', () => {
    beforeEach(() => {
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
          orderSiteId: 'SITE001',
          salesAmount: 1000000, // 仕掛処理前
          outsourcingCost: 200000,
          outsourcingCumulative: 300000,
          outsourcingUnpaid: 100000,
          materialCost: 150000,
          materialCumulative: 250000,
          materialUnpaid: 50000,
          recordingDate: '2024-01-01',
          profitMargin: 65.0,
          isDone: false, // 未完了
          remarks: 'テスト備考',
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
        {
          id: 2,
          orderCode: 'ORD002',
          orderEmployeeId: 456,
          orderId: 2,
          orderIsSbRelated: true,
          orderName: '大阪支社改修',
          orderStatusId: 2,
          orderProjectId: 200,
          orderSiteId: 'SITE002',
          salesAmount: 0, // 仕掛処理後
          outsourcingCost: 100000,
          outsourcingCumulative: 400000,
          outsourcingUnpaid: 200000,
          materialCost: 80000,
          materialCumulative: 320000,
          materialUnpaid: 120000,
          recordingDate: '2024-02-01',
          profitMargin: 0, // WIPになるように差益0
          isDone: true, // 完了
          remarks: 'テスト備考2',
          createdAt: '2024-02-01T00:00:00Z',
          updatedAt: '2024-02-02T00:00:00Z',
        },
        {
          id: 3,
          orderCode: 'ORD003',
          orderEmployeeId: 789,
          orderId: 3,
          orderIsSbRelated: false,
          orderName: '名古屋営業所新設',
          orderStatusId: 1,
          orderProjectId: 300,
          orderSiteId: 'SITE003',
          salesAmount: 500000, // 仕掛処理前
          outsourcingCost: 100000,
          outsourcingCumulative: 150000,
          outsourcingUnpaid: 50000,
          materialCost: 75000,
          materialCumulative: 125000,
          materialUnpaid: 25000,
          recordingDate: '2024-03-01',
          profitMargin: 50.0,
          isDone: true, // 完了
          remarks: 'テスト備考3',
          createdAt: '2024-03-01T00:00:00Z',
          updatedAt: '2024-03-02T00:00:00Z',
        },
      ]
    })

    describe('sourceRecords', () => {
      it('WIPではないレコードを正しく取得する', () => {
        expect(store.sourceRecords).toHaveLength(2)
        expect(store.sourceRecords[0].id).toBe(1)
        expect(store.sourceRecords[1].id).toBe(3)
      })
    })

    describe('processedRecords', () => {
      it('WIPのレコードを正しく取得する', () => {
        expect(store.processedRecords).toHaveLength(1)
        expect(store.processedRecords[0].id).toBe(2)
      })
    })

    describe('hasRecords', () => {
      it('レコードが存在する場合、true を返す', () => {
        expect(store.hasRecords).toBe(true)
      })

      it('レコードが存在しない場合、false を返す', () => {
        store.constructionFinancial = []
        expect(store.hasRecords).toBe(false)
      })
    })

    describe('hasSourceRecords', () => {
      it('WIPではないレコードが存在する場合、true を返す', () => {
        expect(store.hasSourceRecords).toBe(true)
      })

      it('WIPではないレコードが存在しない場合、false を返す', () => {
        // WIPのみの状態にする
        store.constructionFinancial = [store.constructionFinancial[1]]
        expect(store.hasSourceRecords).toBe(false)
      })
    })

    describe('hasProcessedRecords', () => {
      it('WIPのレコードが存在する場合、true を返す', () => {
        expect(store.hasProcessedRecords).toBe(true)
      })

      it('WIPのレコードが存在しない場合、false を返す', () => {
        store.constructionFinancial = [
          store.constructionFinancial[0],
          store.constructionFinancial[2],
        ] // 非WIPのみ
        expect(store.hasProcessedRecords).toBe(false)
      })
    })

    describe('hasCompletedSourceRecords', () => {
      it('非WIPの中に完了済みが存在する場合、true を返す', () => {
        expect(store.hasCompletedSourceRecords).toBe(true)
      })

      it('非WIPの中に完了済みが存在しない場合、false を返す', () => {
        store.constructionFinancial = [
          { ...store.constructionFinancial[0], isDone: false },
          { ...store.constructionFinancial[1], isDone: true }, // WIP側
          { ...store.constructionFinancial[2], isDone: false },
        ]
        expect(store.hasCompletedSourceRecords).toBe(false)
      })
    })

    // 拡張: 売上0でも差益が正でWIPでない場合はsourceRecordsに含まれる
    describe('WIP判定の拡張チェック', () => {
      it('売上0・差益>0・コスト有りはWIPではない', () => {
        store.constructionFinancial = [
          {
            id: 10,
            orderCode: 'ORD010',
            orderEmployeeId: 111,
            orderId: 10,
            orderIsSbRelated: false,
            orderName: 'テスト',
            orderStatusId: 1,
            orderProjectId: 10,
            orderSiteId: 'SITE010',
            salesAmount: 0,
            outsourcingCost: 1000,
            outsourcingCumulative: 1000,
            outsourcingUnpaid: 0,
            materialCost: 0,
            materialCumulative: 0,
            materialUnpaid: 0,
            recordingDate: '2024-01-01',
            profitMargin: 1, // 差益>0 なのでWIPではない
            isDone: false,
            remarks: '',
            createdAt: '2024-01-01',
            updatedAt: '2024-01-01',
          },
        ]
        expect(store.processedRecords).toHaveLength(0)
        expect(store.sourceRecords).toHaveLength(1)
        expect(store.sourceRecords[0].id).toBe(10)
      })
    })
  })

  describe('resetStore', () => {
    it('ストアをリセットできる', () => {
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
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
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
      ]

      store.resetStore()

      expect(store.constructionFinancial).toEqual([])
    })
  })

  describe('completeConstruction', () => {
    it('完成報告ができる', async () => {
      mockPost.mockResolvedValue({})

      // 元レコード（非WIP）を用意
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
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
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
      ]

      await store.completeConstruction()

      expect(mockPost).toHaveBeenCalledWith('/v1/finances/1/complete')
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Complete API Error')
      mockPost.mockRejectedValue(error)
      // 元レコード（非WIP）を用意
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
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
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
      ]

      await expect(store.completeConstruction()).rejects.toThrow(
        'Complete API Error'
      )
    })
  })

  describe('cancelCompletion', () => {
    it('完成取り消しができる', async () => {
      mockDelete.mockResolvedValue({})

      // 元レコード（非WIP）を用意
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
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
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
      ]

      await store.cancelCompletion()

      expect(mockDelete).toHaveBeenCalledWith('/v1/finances/1/complete')
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Cancel API Error')
      mockDelete.mockRejectedValue(error)
      // 元レコード（非WIP）を用意
      store.constructionFinancial = [
        {
          id: 1,
          orderCode: 'ORD001',
          orderEmployeeId: 123,
          orderId: 1,
          orderIsSbRelated: false,
          orderName: '東京本社ビル建設',
          orderStatusId: 1,
          orderProjectId: 100,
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
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-02T00:00:00Z',
        },
      ]

      await expect(store.cancelCompletion()).rejects.toThrow('Cancel API Error')
    })
  })

  describe('updateRemarks', () => {
    it('備考欄を更新できる', async () => {
      mockPost.mockResolvedValue({})

      await store.updateRemarks(1, '更新された備考')

      expect(mockPost).toHaveBeenCalledWith('/v1/finances/1/remarks', {
        remarks: '更新された備考',
      })
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Update API Error')
      mockPost.mockRejectedValue(error)

      await expect(store.updateRemarks(1, '更新された備考')).rejects.toThrow(
        'Update API Error'
      )
    })
  })

  describe('transformApiResponse', () => {
    it('APIレスポンスを内部型に正しく変換する', async () => {
      const mockApiResponse: GetConstructionFinancialApiResponse = [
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
            site_id: 'SITE001',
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
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-02T00:00:00Z',
        },
      ]

      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchConstructionFinancial()

      expect(store.constructionFinancial[0]).toEqual({
        id: 1,
        orderCode: 'ORD001',
        orderEmployeeId: 123,
        orderId: 1,
        orderIsSbRelated: false,
        orderName: '東京本社ビル建設',
        orderStatusId: 1,
        orderProjectId: 100,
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
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
    })
  })
})
