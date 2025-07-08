import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSupplierStore } from '~/stores/suppliers'
import type { SupplierApiResponse } from '~/stores/suppliers/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useSupplierStore', () => {
  let store: ReturnType<typeof useSupplierStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useSupplierStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchSuppliers', () => {
    const mockApiResponse: SupplierApiResponse[] = [
      {
        id: 1,
        code: 'SUP001',
        name: '株式会社サプライヤーA',
        qualified_business_number: '1234567890123',
        cost_type: 'FIXED',
        monthly_debit_day: 25,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: 2,
        code: 'SUP002',
        name: '有限会社サプライヤーB',
        qualified_business_number: '9876543210987',
        cost_type: 'VARIABLE',
        monthly_debit_day: 31,
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
      },
    ]

    it('取引先一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchSuppliers()

      expect(mockGet).toHaveBeenCalledWith('/v1/suppliers')
      expect(store.suppliers).toHaveLength(2)
      expect(store.suppliers[0]).toEqual({
        id: 1,
        code: 'SUP001',
        name: '株式会社サプライヤーA',
        qualifiedBusinessNumber: '1234567890123',
        costType: 'FIXED',
        monthlyDebitDay: 25,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
      expect(store.suppliers[1]).toEqual({
        id: 2,
        code: 'SUP002',
        name: '有限会社サプライヤーB',
        qualifiedBusinessNumber: '9876543210987',
        costType: 'VARIABLE',
        monthlyDebitDay: 31,
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-02T00:00:00Z',
      })
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchSuppliers()

      expect(mockGet).toHaveBeenCalledWith('/v1/suppliers')
      expect(store.suppliers).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchSuppliers()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/suppliers')
    })

    it('複数回fetchSuppliersを呼び出した場合、最新のデータでsuppliersが更新される', async () => {
      // 最初の呼び出し
      mockGet.mockResolvedValueOnce(mockApiResponse)
      await store.fetchSuppliers()
      expect(store.suppliers).toHaveLength(2)

      // 2回目の呼び出し（異なるデータ）
      const newMockResponse: SupplierApiResponse[] = [
        {
          id: 3,
          code: 'SUP003',
          name: '合同会社サプライヤーC',
          qualified_business_number: '1111222233334',
          cost_type: 'MIXED',
          monthly_debit_day: 15,
          created_at: '2024-03-01T00:00:00Z',
          updated_at: '2024-03-01T00:00:00Z',
        },
      ]
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.fetchSuppliers()

      expect(store.suppliers).toHaveLength(1)
      expect(store.suppliers[0]).toEqual({
        id: 3,
        code: 'SUP003',
        name: '合同会社サプライヤーC',
        qualifiedBusinessNumber: '1111222233334',
        costType: 'MIXED',
        monthlyDebitDay: 15,
        createdAt: '2024-03-01T00:00:00Z',
        updatedAt: '2024-03-01T00:00:00Z',
      })
    })
  })

  describe('初期状態', () => {
    it('suppliersが空配列で初期化される', () => {
      expect(store.suppliers).toEqual([])
    })
  })
})
