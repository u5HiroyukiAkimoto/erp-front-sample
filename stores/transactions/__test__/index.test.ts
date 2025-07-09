import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTransactionStore } from '~/stores/transactions'
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
  TransactionApiRequest,
} from '~/stores/transactions/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useTransactionStore', () => {
  let store: ReturnType<typeof useTransactionStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useTransactionStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  const mockCreditResponse: GetCreditApiResponse[] = [
    {
      id: '1',
      department_id: 1,
      department_code: 'DEV',
      department_name: '開発部',
      project_id: 1,
      project_name: 'プロジェクトA',
      project_code: 'PROJ001',
      order_id: 1,
      order_code: 'ORD001',
      order_name: '東京本社ビル建設',
      site_id: 1,
      site_code: 'SITE001',
      order_number: 'ON001',
      supplier_id: 1,
      supplier_name: '建設株式会社',
      category_id: 1,
      category_code: 1,
      category_name: '材料費',
      is_sb_related: false,
      qualified_business_number: '1234567890123',
      amount_pre_tax: 100000,
      amount_with_tax: 110000,
      tax_category: 'TAXABLE_11',
      tax_rate: 'STANDARD_10',
      recording_date: '2024-01-01',
      credit_date: '2024-01-01',
      branch_code: '001',
      invoice_number: 'INV001',
      invoice_date: '2024-01-01',
      acceptance_date: '2024-01-01',
      expected_credit_date: '2024-01-15',
      invoice_type: 'INTERIM',
      credit_method: 'CASH',
      bill_issue_date: null,
      bill_site_days: null,
      bill_due_date: null,
      bill_ratio: null,
      remarks: null,
      employee_id: 1,
      employee_number: 1001,
      last_name: '田中',
      first_name: '太郎',
      email: 'tanaka@example.com',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
      deleted_at: null,
    },
  ]

  const mockDebitResponse: GetDebitApiResponse[] = [
    {
      id: '1',
      department_id: 1,
      department_code: 1,
      department_name: '開発部',
      project_id: 1,
      project_name: 'プロジェクトA',
      project_code: 'PROJ001',
      order_id: 1,
      order_code: 'ORD001',
      order_name: '東京本社ビル建設',
      site_id: 1,
      site_code: 'SITE001',
      supplier_id: 1,
      supplier_name: '建設株式会社',
      category_id: 1,
      category_code: 1,
      category_name: '材料費',
      is_sb_related: false,
      qualified_business_number: '1234567890123',
      amount_pre_tax: 50000,
      amount_with_tax: 55000,
      tax_category: 'TAXABLE_31',
      tax_rate: 'STANDARD_10',
      recording_date: '2024-01-01',
      order_number: 'ON001',
      debit_date: '2024-01-01',
      invoice_issue_date: '2024-01-01',
      invoice_number: 'INV001',
      expected_debit_date: '2024-01-15',
      debit_method: 'CASH',
      bill_issue_date: '2024-01-01',
      bill_site_days: 30,
      bill_due_date: '2024-01-31',
      bill_ratio: 0.5,
      remarks: 'テスト備考',
      employee_id: 1,
      employee_number: 1001,
      last_name: '田中',
      first_name: '太郎',
      email: 'tanaka@example.com',
      created_at: '2024-01-01T00:00:00Z',
      updated_at: '2024-01-01T00:00:00Z',
      deleted_at: null,
    },
  ]

  describe('fetchTransactionsData', () => {
    it('入金と出金の両方のデータを並行取得できる', async () => {
      mockGet
        .mockResolvedValueOnce(mockCreditResponse)
        .mockResolvedValueOnce(mockDebitResponse)

      await store.fetchTransactionsData()

      expect(mockGet).toHaveBeenCalledTimes(2)
      expect(mockGet).toHaveBeenNthCalledWith(1, '/v1/credits', {
        params: undefined,
      })
      expect(mockGet).toHaveBeenNthCalledWith(2, '/v1/debits', {
        params: undefined,
      })
      expect(store.credits).toEqual(mockCreditResponse)
      expect(store.debits).toEqual(mockDebitResponse)
    })

    it('クエリパラメータ付きで入金と出金のデータを取得できる', async () => {
      const query = { page: '1', limit: '10' }
      mockGet
        .mockResolvedValueOnce(mockCreditResponse)
        .mockResolvedValueOnce(mockDebitResponse)

      await store.fetchTransactionsData(query)

      expect(mockGet).toHaveBeenNthCalledWith(1, '/v1/credits', {
        params: query,
      })
      expect(mockGet).toHaveBeenNthCalledWith(2, '/v1/debits', {
        params: query,
      })
      expect(store.credits).toEqual(mockCreditResponse)
      expect(store.debits).toEqual(mockDebitResponse)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchTransactionsData()).rejects.toThrow('API Error')
    })
  })

  describe('fetchTransactionsFromSearch', () => {
    it('検索パラメータから空の値を除外してAPIを呼び出す', async () => {
      mockGet
        .mockResolvedValueOnce(mockCreditResponse)
        .mockResolvedValueOnce([])

      const searchParams: TransactionApiRequest = {
        type: 'credits',
        'department-id': 1,
        'project-name': 'プロジェクトA',
        'order-name': '',
        'supplier-id': undefined,
        'min-amount': 1000,
        'max-amount': undefined,
      }

      await store.fetchTransactionsFromSearch(searchParams)

      expect(store.credits).toEqual(mockCreditResponse)
      expect(store.debits).toEqual([])
    })

    it('全ての値が空の場合でも正常に動作する', async () => {
      mockGet.mockResolvedValueOnce([]).mockResolvedValueOnce([])

      const searchParams: TransactionApiRequest = {
        type: 'all',
        'department-id': undefined,
        'project-name': '',
        'order-name': '',
        'supplier-id': undefined,
        'min-amount': undefined,
        'max-amount': undefined,
      }

      await store.fetchTransactionsFromSearch(searchParams)

      expect(store.credits).toEqual([])
      expect(store.debits).toEqual([])
    })
  })

  describe('初期状態', () => {
    it('creditsとdebitsが空配列で初期化される', () => {
      expect(store.credits).toEqual([])
      expect(store.debits).toEqual([])
    })
  })
})
