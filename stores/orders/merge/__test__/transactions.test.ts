import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useOrderMergeTransactionStore } from '../transactions'
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
} from '~/stores/transactions/types/api'

// composablesをモック化
const mockProcessedQuery = vi.fn()
const mockGet = vi.fn()
const mockPost = vi.fn()

vi.mock('@/composables/use-query-to-string', () => ({
  useQueryToString: () => ({
    processedQuery: mockProcessedQuery,
  }),
}))

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => ({
    get: mockGet,
    post: mockPost,
  }),
}))

describe('useOrderMergeTransactionStore', () => {
  let store: ReturnType<typeof useOrderMergeTransactionStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useOrderMergeTransactionStore()
    vi.clearAllMocks()
    mockProcessedQuery.mockImplementation((query) => query || {})
  })

  describe('初期状態', () => {
    it('processedSourceTransactionsが空配列で初期化される', () => {
      expect(store.processedSourceTransactions).toEqual([])
    })

    it('processedTargetTransactionsが空配列で初期化される', () => {
      expect(store.processedTargetTransactions).toEqual([])
    })

    it('selectedSourceTransactionsが空配列で初期化される', () => {
      expect(store.selectedSourceTransactions).toEqual([])
    })

    it('sourceDebitsForSaveが空配列で初期化される', () => {
      expect(store.sourceDebitsForSave).toEqual([])
    })
  })

  describe('fetchSourceTransactionsData', () => {
    const mockCreditsResponse: GetCreditApiResponse[] = [
      {
        id: '1',
        department_id: 1,
        department_code: 'DEPT001',
        department_name: 'テスト部署1',
        project_id: 1,
        project_name: 'テストプロジェクト1',
        project_code: 'PROJ001',
        order_id: 1,
        order_code: 'ORD001',
        order_name: 'テスト工事1',
        is_sb_related: false,
        site_id: 1,
        site_code: 'SITE001',
        supplier_id: 1,
        supplier_name: 'テスト業者1',
        category_id: 1,
        category_code: 101,
        category_name: 'カテゴリ1',
        credit_date: '2024-01-01',
        order_number: 'ORDER001',
        branch_code: 'BR001',
        amount_pre_tax: 100000,
        amount_with_tax: 110000,
        tax_category: 'TAXABLE_11' as const,
        tax_rate: 'STANDARD_10' as const,
        qualified_business_number: 'T1234567890123',
        invoice_number: 'INV001',
        invoice_date: '2024-01-01',
        acceptance_date: '2024-01-01',
        recording_date: '2024-01-01',
        expected_credit_date: '2024-01-15',
        invoice_type: 'INITIAL' as const,
        credit_method: 'CASH' as const,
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

    const mockDebitsResponse: GetDebitApiResponse[] = [
      {
        id: '1',
        department_id: 1,
        department_code: 1,
        department_name: 'テスト部署1',
        project_id: 1,
        project_name: 'テストプロジェクト1',
        project_code: 'PROJ001',
        order_id: 1,
        order_name: 'テスト工事1',
        order_code: 'ORD001',
        is_sb_related: false,
        site_id: 1,
        site_code: 'SITE001',
        supplier_id: 1,
        supplier_name: 'テスト業者1',
        category_id: 1,
        category_code: 201,
        category_name: 'カテゴリ1',
        order_number: 'ORDER001',
        debit_date: '2024-01-01',
        amount_pre_tax: 50000,
        amount_with_tax: 55000,
        tax_category: 'TAXABLE_31' as const,
        tax_rate: 'STANDARD_10' as const,
        qualified_business_number: 'T1234567890123',
        invoice_issue_date: '2024-01-01',
        invoice_number: 'INV001',
        recording_date: '2024-01-01',
        expected_debit_date: '2024-01-15',
        debit_method: 'CASH' as const,
        bill_issue_date: '2024-01-01',
        bill_site_days: 30,
        bill_due_date: '2024-01-31',
        bill_ratio: 50,
        remarks: '',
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

    it('ソーストランザクションデータを正常に取得できる', async () => {
      mockGet
        .mockResolvedValueOnce(mockCreditsResponse)
        .mockResolvedValueOnce(mockDebitsResponse)

      await store.fetchSourceTransactionsData()

      expect(mockGet).toHaveBeenCalledTimes(2)
      expect(mockGet).toHaveBeenNthCalledWith(1, '/v1/credits', {
        params: {},
      })
      expect(mockGet).toHaveBeenNthCalledWith(2, '/v1/debits', {
        params: {},
      })
      expect(store.processedSourceTransactions).toHaveLength(2)
      expect(store.processedSourceTransactions[0].type).toBe('入金')
      expect(store.processedSourceTransactions[1].type).toBe('出金')
    })

    it('クエリパラメータを使用してソーストランザクションデータを取得できる', async () => {
      const query = { 'order-ids': ['1'] }
      mockProcessedQuery.mockReturnValue(query)
      mockGet
        .mockResolvedValueOnce(mockCreditsResponse)
        .mockResolvedValueOnce(mockDebitsResponse)

      await store.fetchSourceTransactionsData(query)

      expect(mockProcessedQuery).toHaveBeenCalledWith(query)
      expect(mockGet).toHaveBeenCalledWith('/v1/credits', {
        params: query,
      })
      expect(mockGet).toHaveBeenCalledWith('/v1/debits', {
        params: query,
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchSourceTransactionsData()).rejects.toThrow(
        'API Error'
      )
    })
  })

  describe('fetchTargetTransactionsData', () => {
    const mockCreditsResponse: GetCreditApiResponse[] = []
    const mockDebitsResponse: GetDebitApiResponse[] = []

    it('ターゲットトランザクションデータを正常に取得できる', async () => {
      mockGet
        .mockResolvedValueOnce(mockCreditsResponse)
        .mockResolvedValueOnce(mockDebitsResponse)

      await store.fetchTargetTransactionsData()

      expect(mockGet).toHaveBeenCalledTimes(2)
      expect(mockGet).toHaveBeenNthCalledWith(1, '/v1/credits', {
        params: {},
      })
      expect(mockGet).toHaveBeenNthCalledWith(2, '/v1/debits', {
        params: {},
      })
      expect(store.processedTargetTransactions).toHaveLength(0)
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValueOnce([]).mockResolvedValueOnce([])

      await store.fetchTargetTransactionsData()

      expect(store.processedTargetTransactions).toEqual([])
    })
  })

  describe('moveToTargetOrders', () => {
    beforeEach(() => {
      // テスト用データを設定
      store.selectedSourceTransactions = ['credit_1', 'debit_1']
    })

    it('ターゲットオーダーがnullの場合は処理を中止する', () => {
      const consoleErrorSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {})

      store.moveToTargetOrders(null)

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Target order is not selected.'
      )
      consoleErrorSpy.mockRestore()
    })

    it('選択されたトランザクションがない場合は処理を中止する', () => {
      store.selectedSourceTransactions = []
      const targetOrder = {
        id: 1,
        code: 'TARGET001',
        name: 'ターゲット工事',
      }

      store.moveToTargetOrders(targetOrder)

      // 処理が実行されないことを確認（processedTargetTransactionsが変更されない）
      expect(store.processedTargetTransactions).toEqual([])
    })
  })

  describe('postMergeTransactions', () => {
    it('マージトランザクションを正常に送信できる', async () => {
      mockPost.mockResolvedValue({})

      await store.postMergeTransactions(1, 2)

      expect(mockPost).toHaveBeenCalledWith('/v1/orders/1/transfer', {
        target_order_id: 2,
        debit_ids: [],
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Merge API Error')
      mockPost.mockRejectedValue(mockError)

      await expect(store.postMergeTransactions(1, 2)).rejects.toThrow(
        'Merge API Error'
      )
    })
  })

  describe('データ変換とフォーマット', () => {
    const mockCreditResponse: GetCreditApiResponse = {
      id: '1',
      department_id: 1,
      department_code: 'DEPT001',
      department_name: 'テスト部署',
      project_id: 1,
      project_name: 'テストプロジェクト',
      project_code: 'PROJ001',
      order_id: 1,
      order_code: 'ORD001',
      order_name: 'テスト工事',
      is_sb_related: false,
      site_id: 1,
      site_code: 'SITE001',
      supplier_id: 1,
      supplier_name: 'テスト業者',
      category_id: 1,
      category_code: 101,
      category_name: 'カテゴリ1',
      credit_date: '2024-01-01',
      order_number: 'ORDER001',
      branch_code: 'BR001',
      amount_pre_tax: 100000,
      amount_with_tax: 110000,
      tax_category: 'TAXABLE_11' as const,
      tax_rate: 'STANDARD_10' as const,
      qualified_business_number: 'T1234567890123',
      invoice_number: 'INV001',
      invoice_date: '2024-01-01',
      acceptance_date: '2024-01-01',
      recording_date: '2024-01-01',
      expected_credit_date: '2024-01-15',
      invoice_type: 'INITIAL' as const,
      credit_method: 'CASH' as const,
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
    }

    it('入金データが正しくTableItemに変換される', async () => {
      mockGet
        .mockResolvedValueOnce([mockCreditResponse])
        .mockResolvedValueOnce([])

      await store.fetchSourceTransactionsData()

      const item = store.processedSourceTransactions[0]
      expect(item.id).toBe('credit_1')
      expect(item.type).toBe('入金')
      expect(item.department).toBe('テスト部署')
      expect(item.project).toBe('テストプロジェクト')
      expect(item.recordingDate).toBe('2024/01/01')
      expect(item.isSaveWaiting).toBe(false)
    })

    it('recording_dateがnullの場合は空文字に変換される', async () => {
      const creditWithNullDate = {
        ...mockCreditResponse,
        recording_date: null,
      }
      mockGet
        .mockResolvedValueOnce([creditWithNullDate])
        .mockResolvedValueOnce([])

      await store.fetchSourceTransactionsData()

      const item = store.processedSourceTransactions[0]
      expect(item.recordingDate).toBe('')
    })

    it('不正な日付形式の場合は空文字に変換される', async () => {
      const creditWithInvalidDate = {
        ...mockCreditResponse,
        recording_date: 'invalid-date',
      }
      mockGet
        .mockResolvedValueOnce([creditWithInvalidDate])
        .mockResolvedValueOnce([])

      await store.fetchSourceTransactionsData()

      const item = store.processedSourceTransactions[0]
      expect(item.recordingDate).toBe('')
    })
  })
})
