import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useDebitStore, initialDebitFormData } from '../debit'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'

// useAuthenticatedFetchをモック化
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockPut = vi.fn()
const mockDelete = vi.fn()

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => ({
    get: mockGet,
    post: mockPost,
    put: mockPut,
    delete: mockDelete,
  }),
}))

describe('useDebitStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('初期値が正しく設定されている', () => {
    const store = useDebitStore()
    expect(store.formData).toEqual(initialDebitFormData)
  })

  it('updateConstructionName - 工事名を更新できる', () => {
    const store = useDebitStore()
    store.updateConstructionName('新しい工事名')
    expect(store.formData.constructionName).toBe('新しい工事名')
  })

  it('updateTaxCategory - 税区分を更新できる', () => {
    const store = useDebitStore()
    store.updateTaxCategory('TAXABLE_31')
    expect(store.formData.taxCategory).toBe('TAXABLE_31')
  })

  it('updateTaxRate - 税率を更新できる', () => {
    const store = useDebitStore()
    store.updateTaxRate('STANDARD_10')
    expect(store.formData.taxRate).toBe('STANDARD_10')
  })

  it('updateExpectedDebitDate - 支払予定日を更新できる', () => {
    const store = useDebitStore()
    store.updateExpectedDebitDate('2024-12-31')
    expect(store.formData.expectedDebitDate).toBe('2024-12-31')
  })

  it('updateQualifiedBusinessNumber - 適格事業者番号を更新できる', () => {
    const store = useDebitStore()
    store.updateQualifiedBusinessNumber('T1234567890123')
    expect(store.formData.qualifiedBusinessNumber).toBe('T1234567890123')
  })

  it('updateAmountWithTax - 税込金額を更新できる', () => {
    const store = useDebitStore()
    store.updateAmountWithTax(100000)
    expect(store.formData.amountWithTax).toBe(100000)
  })

  it('updateAmountPreTax - 税抜金額を更新できる', () => {
    const store = useDebitStore()
    store.updateAmountPreTax(90000)
    expect(store.formData.amountPreTax).toBe(90000)
  })

  it('updateBillFields - 手形関連フィールドを更新できる', () => {
    const store = useDebitStore()
    store.updateBillFields({
      billIssueDate: '2024-01-01',
      siteData: 30,
      billDueDate: '2024-01-31',
      billRatio: 50,
    })
    expect(store.formData.billIssueDate).toBe('2024-01-01')
    expect(store.formData.siteData).toBe(30)
    expect(store.formData.billDueDate).toBe('2024-01-31')
    expect(store.formData.billRatio).toBe(50)
  })

  it('resetForm - フォームを初期値にリセットできる', () => {
    const store = useDebitStore()
    // 値を変更
    store.updateConstructionName('テスト工事')
    store.updateAmountWithTax(100000)
    // リセット
    store.resetForm()
    expect(store.formData).toEqual(initialDebitFormData)
  })

  it('setFormData - フォームデータを設定できる', () => {
    const store = useDebitStore()
    const testData = {
      ...initialDebitFormData,
      constructionName: 'テスト工事',
      amountWithTax: 100000,
    }
    store.setFormData(testData)
    expect(store.formData).toEqual(testData)
  })

  describe('getDebitData', () => {
    it('出金データを正常に取得できる', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        debit_date: '2024-01-01',
        tax_category: 'TAXABLE_31' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: 'T1234567890123',
        invoice_number: 'INV-001',
        invoice_issue_date: '2024-01-01',
        recording_date: '2024-01-01',
        category_id: 1,
        debit_method: 'CASH' as const,
        expected_debit_date: '2024-01-15',
        bill_issue_date: '2024-01-01',
        bill_site_days: 30,
        bill_due_date: '2024-01-31',
        bill_ratio: 50,
        remarks: 'テスト備考',
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useDebitStore()
      await store.getDebitData('1')

      expect(mockGet).toHaveBeenCalledWith('/v1/debits/1')
      expect(store.formData.orderNumber).toBe('ORD-001')
      expect(store.formData.supplierName).toBe('テスト業者')
      expect(store.formData.constructionName).toBe('テスト工事')
      expect(store.formData.paymentMethod).toEqual([CASH_NUM])
    })

    it('電子記録債権の場合、正しい支払方法が設定される', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        debit_date: '2024-01-01',
        tax_category: 'TAXABLE_31' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: '',
        invoice_number: '',
        invoice_issue_date: '',
        recording_date: '2024-01-01',
        category_id: 1,
        debit_method: 'ELECTRONIC_BILL' as const,
        expected_debit_date: null,
        bill_issue_date: null,
        bill_site_days: 0,
        bill_due_date: null,
        bill_ratio: null,
        remarks: null,
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useDebitStore()
      await store.getDebitData('1')

      expect(store.formData.paymentMethod).toEqual([ERMC_NUM])
    })

    it('現金と手形の場合、正しい支払方法が設定される', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        debit_date: '2024-01-01',
        tax_category: 'TAXABLE_31' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: '',
        invoice_number: '',
        invoice_issue_date: '',
        recording_date: '2024-01-01',
        category_id: 1,
        debit_method: 'CASH_AND_BILL' as const,
        expected_debit_date: null,
        bill_issue_date: null,
        bill_site_days: 0,
        bill_due_date: null,
        bill_ratio: null,
        remarks: null,
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useDebitStore()
      await store.getDebitData('1')

      expect(store.formData.paymentMethod).toEqual([CASH_NUM, NOTE_PAYMENT_NUM])
    })

    it('APIエラーが発生した場合、エラーがスローされる', async () => {
      mockGet.mockRejectedValue(new Error('API Error'))

      const store = useDebitStore()
      await expect(store.getDebitData('1')).rejects.toThrow('API Error')
    })
  })

  describe('postDebitData', () => {
    it('出金データを正常に登録できる', async () => {
      const mockResponse = { id: 1, success: true }
      mockPost.mockResolvedValue(mockResponse)

      const store = useDebitStore()
      store.setFormData({
        ...initialDebitFormData,
        orderId: '1',
        supplierId: '100',
        orderNumber: 'ORD-001',
        debitDate: '2024-01-01',
        amountPreTax: 90000,
        amountWithTax: 99000,
        taxCategory: 'TAXABLE_31',
        taxRate: 'STANDARD_10',
        paymentMethod: [CASH_NUM],
      })

      const result = await store.postDebitData()

      expect(mockPost).toHaveBeenCalledWith(
        '/v1/debits',
        expect.objectContaining({
          order_id: 1,
          supplier_id: 100,
          order_number: 'ORD-001',
          debit_date: '2024-01-01',
          amount_pre_tax: 90000,
          amount_with_tax: 99000,
          tax_category: 'TAXABLE_31',
          tax_rate: 'STANDARD_10',
          debit_method: 'CASH',
        })
      )
      expect(result).toBe(mockResponse)
    })

    it('無効な支払方法の場合、エラーがスローされる', async () => {
      const store = useDebitStore()
      store.setFormData({
        ...initialDebitFormData,
        paymentMethod: [], // 空の配列
      })

      await expect(store.postDebitData()).rejects.toThrow(
        '出金方法が選択されていません。'
      )
    })
  })

  describe('putDebitData', () => {
    it('出金データを正常に更新できる', async () => {
      const mockResponse = { id: '1', updated: true }
      mockPut.mockResolvedValue(mockResponse)

      const store = useDebitStore()
      store.setFormData({
        ...initialDebitFormData,
        orderId: '1',
        supplierId: '100',
        paymentMethod: [CASH_NUM],
      })

      const result = await store.putDebitData('1')

      expect(mockPut).toHaveBeenCalledWith('/v1/debits/1', expect.any(Object))
      expect(result).toBe(mockResponse)
    })
  })

  describe('deleteDebitData', () => {
    it('出金データを正常に削除できる', async () => {
      mockDelete.mockResolvedValue({})

      const store = useDebitStore()
      await store.deleteDebitData('1')

      expect(mockDelete).toHaveBeenCalledWith('/v1/debits/1')
    })

    it('削除時にAPIエラーが発生した場合、エラーがスローされる', async () => {
      mockDelete.mockRejectedValue(new Error('Delete Error'))

      const store = useDebitStore()
      await expect(store.deleteDebitData('1')).rejects.toThrow('Delete Error')
    })
  })
})
