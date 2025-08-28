import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useInspectionEditStore } from '~/stores/reports/edit/inspection/edit'
import type { ConstructionFinancialData } from '~/stores/reports/edit/types'

// useAuthenticatedFetch のモック
const mockPost = vi.fn()
const mockPut = vi.fn()
const mockUseAuthenticatedFetch = {
  post: mockPost,
  put: mockPut,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useInspectionEditStore', () => {
  let store: ReturnType<typeof useInspectionEditStore>
  const cf = (
    overrides: Partial<ConstructionFinancialData> = {}
  ): ConstructionFinancialData => ({
    id: 1,
    orderCode: 'ORD001',
    orderEmployeeId: 1,
    orderId: 1,
    orderIsSbRelated: false,
    orderName: 'テスト',
    orderStatusId: 1,
    orderProjectId: 1,
    orderSiteId: 'SITE001',
    salesAmount: 0,
    outsourcingCost: 0,
    outsourcingCumulative: 0,
    outsourcingUnpaid: 0,
    materialCost: 0,
    materialCumulative: 0,
    materialUnpaid: 0,
    recordingDate: '2024-01-01',
    profitMargin: 0,
    isDone: false,
    remarks: '',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  })

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useInspectionEditStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('初期状態', () => {
    it('inspection が初期値で初期化される', () => {
      expect(store.inspection).toEqual({
        id: 0,
        recordingDate: '',
        outsourcingCost: 0,
        outsourcingCumulative: 0,
        materialCost: 0,
        materialCumulative: 0,
      })
    })
  })

  describe('setInspection', () => {
    it('ConstructionFinancialData から inspection に正しくセットされる', () => {
      const data: ConstructionFinancialData = cf({
        id: 10,
        recordingDate: '2024-05-01',
        outsourcingCost: 1111,
        outsourcingCumulative: 2222,
        materialCost: 3333,
        materialCumulative: 4444,
      })

      store.setInspection(data)

      expect(store.inspection).toEqual({
        id: 10,
        recordingDate: '2024-05-01',
        outsourcingCost: 1111,
        outsourcingCumulative: 2222,
        materialCost: 3333,
        materialCumulative: 4444,
      })
    })
  })

  describe('createInspection', () => {
    it('仕掛処理を作成できる（正しいパラメータでPOSTされる）', async () => {
      mockPost.mockResolvedValue({})

      // 入力値をセット
      store.setInspection(
        cf({
          id: 99,
          recordingDate: '2024-06-15',
          outsourcingCost: 5000,
          outsourcingCumulative: 9000,
          materialCost: 7000,
          materialCumulative: 12000,
        })
      )

      await store.createInspection(123)

      expect(mockPost).toHaveBeenCalledWith('/v1/finances/wip', {
        order_id: 123,
        recording_date: '2024-06-15',
        outsourcing_cost: 5000,
        outsourcing_cumulative: 9000,
        material_cost: 7000,
        material_cumulative: 12000,
      })
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Create WIP Error')
      mockPost.mockRejectedValue(error)

      await expect(store.createInspection(1)).rejects.toThrow(
        'Create WIP Error'
      )
    })
  })

  describe('updateInspection', () => {
    it('仕掛処理を更新できる（正しいパラメータでPUTされる）', async () => {
      mockPut.mockResolvedValue({})

      // 入力値をセット
      store.setInspection(
        cf({
          id: 77,
          recordingDate: '2024-07-20',
          outsourcingCost: 8000,
          outsourcingCumulative: 18000,
          materialCost: 6000,
          materialCumulative: 24000,
        })
      )

      const finishedFinanceId = 55
      const unfinishedFinanceId = 66
      await store.updateInspection(finishedFinanceId, unfinishedFinanceId)

      expect(mockPut).toHaveBeenCalledWith('/v1/finances/wip/66', {
        finished_finance_id: 55,
        recording_date: '2024-07-20',
        outsourcing_cost: 8000,
        outsourcing_cumulative: 18000,
        material_cost: 6000,
        material_cumulative: 24000,
      })
    })

    it('API エラーが発生した場合、エラーが再スローされる', async () => {
      const error = new Error('Update WIP Error')
      mockPut.mockRejectedValue(error)

      await expect(store.updateInspection(1, 2)).rejects.toThrow(
        'Update WIP Error'
      )
    })
  })

  describe('resetStore', () => {
    it('ストアをリセットできる', () => {
      // 値を変更
      store.setInspection(
        cf({
          id: 1,
          recordingDate: '2024-01-01',
          outsourcingCost: 10,
          outsourcingCumulative: 20,
          materialCost: 30,
          materialCumulative: 40,
        })
      )

      store.resetStore()

      expect(store.inspection).toEqual({
        id: 0,
        recordingDate: '',
        outsourcingCost: 0,
        outsourcingCumulative: 0,
        materialCost: 0,
        materialCumulative: 0,
      })
    })
  })
})
