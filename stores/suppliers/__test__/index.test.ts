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
        code: 11111,
        name: '取引先名1',
        supplier_type_id: 1,
        jdl_registered_name: 'JDL取引先名1',
        qualified_business_number: '1234567',
        bank_name: 'みずほ銀行',
        bank_code: '0001',
        branch_name: '東京営業部',
        branch_code: '001',
        account_type: '1',
        account_number: '1234567',
        account_holder_kana: 'タカハシ　タロウ',
        phone_number: '03-1234-5678',
        address: '東京都千代田区丸の内1-1-1',
        has_mutual_aid: false,
        monthly_debit_day: 1,
        remarks: '備考テキスト',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: 2,
        code: 22222,
        name: '取引先名2',
        supplier_type_id: 2,
        jdl_registered_name: 'JDL取引先名2',
        qualified_business_number: '1234567',
        bank_name: 'みずほ銀行',
        bank_code: '0002',
        branch_name: '東京営業部',
        branch_code: '002',
        account_type: '2',
        account_number: '1234567',
        account_holder_kana: 'タカハシ　タロウ',
        phone_number: '03-1234-5678',
        address: '東京都千代田区丸の内1-1-1',
        has_mutual_aid: true,
        monthly_debit_day: 31,
        remarks: '備考テキスト備考テキスト',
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
        code: 11111,
        name: '取引先名1',
        supplier_type_id: 1,
        jdl_registered_name: 'JDL取引先名1',
        qualified_business_number: '1234567',
        bank_name: 'みずほ銀行',
        bank_code: '0001',
        branch_name: '東京営業部',
        branch_code: '001',
        account_type: '1',
        account_number: '1234567',
        account_holder_kana: 'タカハシ　タロウ',
        phone_number: '03-1234-5678',
        address: '東京都千代田区丸の内1-1-1',
        has_mutual_aid: false,
        monthly_debit_day: 1,
        remarks: '備考テキスト',
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      })
      expect(store.suppliers[1]).toEqual({
        id: 2,
        code: 22222,
        name: '取引先名2',
        supplier_type_id: 2,
        jdl_registered_name: 'JDL取引先名2',
        qualified_business_number: '1234567',
        bank_name: 'みずほ銀行',
        bank_code: '0002',
        branch_name: '東京営業部',
        branch_code: '002',
        account_type: '2',
        account_number: '1234567',
        account_holder_kana: 'タカハシ　タロウ',
        phone_number: '03-1234-5678',
        address: '東京都千代田区丸の内1-1-1',
        has_mutual_aid: true,
        monthly_debit_day: 31,
        remarks: '備考テキスト備考テキスト',
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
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
          code: 33333,
          name: '取引先名3',
          supplier_type_id: 1,
          jdl_registered_name: 'JDL取引先名3',
          qualified_business_number: '1234567',
          bank_name: 'みずほ銀行',
          bank_code: '0003',
          branch_name: '東京営業部',
          branch_code: '003',
          account_type: '3',
          account_number: '1234567',
          account_holder_kana: 'タカハシ　タロウ',
          phone_number: '03-1234-5678',
          address: '東京都千代田区丸の内1-1-1',
          has_mutual_aid: true,
          monthly_debit_day: 25,
          remarks: '備考テキスト備考テキスト',
          created_at: '2024-03-01T00:00:00Z',
          updated_at: '2024-03-02T00:00:00Z',
        },
      ]
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.fetchSuppliers()

      expect(store.suppliers).toHaveLength(1)
      expect(store.suppliers[0]).toEqual({
        id: 3,
        code: 33333,
        name: '取引先名3',
        supplier_type_id: 1,
        jdl_registered_name: 'JDL取引先名3',
        qualified_business_number: '1234567',
        bank_name: 'みずほ銀行',
        bank_code: '0003',
        branch_name: '東京営業部',
        branch_code: '003',
        account_type: '3',
        account_number: '1234567',
        account_holder_kana: 'タカハシ　タロウ',
        phone_number: '03-1234-5678',
        address: '東京都千代田区丸の内1-1-1',
        has_mutual_aid: true,
        monthly_debit_day: 25,
        remarks: '備考テキスト備考テキスト',
        created_at: '2024-03-01T00:00:00Z',
        updated_at: '2024-03-02T00:00:00Z',
      })
    })
  })

  describe('初期状態', () => {
    it('suppliersが空配列で初期化される', () => {
      expect(store.suppliers).toEqual([])
    })
  })
})
