import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCreditStore, initialCreditFormData } from '../credit'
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

describe('useCreditStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('初期値が正しく設定されている', () => {
    const store = useCreditStore()
    expect(store.formData).toEqual(initialCreditFormData)
  })

  it('updateConstructionName - 工事名を更新できる', () => {
    const store = useCreditStore()
    store.updateConstructionName('新しい工事名')
    expect(store.formData.constructionName).toBe('新しい工事名')
  })

  it('updateTaxCategory - 税区分を更新できる', () => {
    const store = useCreditStore()
    store.updateTaxCategory('TAXABLE_11')
    expect(store.formData.taxCategory).toBe('TAXABLE_11')
  })

  it('updateTaxRate - 税率を更新できる', () => {
    const store = useCreditStore()
    store.updateTaxRate('STANDARD_10')
    expect(store.formData.taxRate).toBe('STANDARD_10')
  })

  it('updateExpectedCreditDate - 現金入金予定日を更新できる', () => {
    const store = useCreditStore()
    store.updateExpectedCreditDate('2024-12-31')
    expect(store.formData.expectedCreditDate).toBe('2024-12-31')
  })

  it('updateQualifiedBusinessNumber - 適格事業者番号を更新できる', () => {
    const store = useCreditStore()
    store.updateQualifiedBusinessNumber('T1234567890123')
    expect(store.formData.qualifiedBusinessNumber).toBe('T1234567890123')
  })

  it('updateAmountWithTax - 税込金額を更新できる', () => {
    const store = useCreditStore()
    store.updateAmountWithTax(100000)
    expect(store.formData.amountWithTax).toBe(100000)
  })

  it('updateAmountPreTax - 税抜金額を更新できる', () => {
    const store = useCreditStore()
    store.updateAmountPreTax(90000)
    expect(store.formData.amountPreTax).toBe(90000)
  })

  it('updateBillFields - 手形関連フィールドを更新できる', () => {
    const store = useCreditStore()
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
    const store = useCreditStore()
    // 値を変更
    store.updateConstructionName('テスト工事')
    store.updateAmountWithTax(100000)
    // リセット
    store.resetForm()
    expect(store.formData).toEqual(initialCreditFormData)
  })

  it('setFormData - フォームデータを設定できる', () => {
    const store = useCreditStore()
    const testData = {
      ...initialCreditFormData,
      constructionName: 'テスト工事',
      amountWithTax: 100000,
    }
    store.setFormData(testData)
    expect(store.formData).toEqual(testData)
  })

  describe('getCreditData', () => {
    it('入金データを正常に取得できる', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        branch_code: 'BR-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        credit_date: '2024-01-01',
        tax_category: 'TAXABLE_11' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: 'T1234567890123',
        invoice_number: 'INV-001',
        invoice_date: '2024-01-01',
        recording_date: '2024-01-01',
        invoice_type: 'QUALIFIED' as const,
        category_id: 1,
        credit_method: 'CASH' as const,
        expected_credit_date: '2024-01-15',
        bill_issue_date: '2024-01-01',
        bill_site_days: 30,
        bill_due_date: '2024-01-31',
        bill_ratio: 50,
        acceptance_date: '2024-01-01',
        remarks: 'テスト備考',
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useCreditStore()
      await store.getCreditData('1')

      expect(mockGet).toHaveBeenCalledWith('/v1/credits/1')
      expect(store.formData.orderNumber).toBe('ORD-001')
      expect(store.formData.supplierName).toBe('テスト業者')
      expect(store.formData.constructionName).toBe('テスト工事')
      expect(store.formData.paymentMethod).toEqual([CASH_NUM])
    })

    it('電子記録債権の場合、正しい支払方法が設定される', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        branch_code: 'BR-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        credit_date: '2024-01-01',
        tax_category: 'TAXABLE_11' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: '',
        invoice_number: '',
        invoice_date: '',
        recording_date: '2024-01-01',
        invoice_type: 'INITIAL' as const,
        category_id: 1,
        credit_method: 'ELECTRONIC_BILL' as const,
        expected_credit_date: null,
        bill_issue_date: null,
        bill_site_days: 0,
        bill_due_date: null,
        bill_ratio: null,
        acceptance_date: null,
        remarks: null,
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useCreditStore()
      await store.getCreditData('1')

      expect(store.formData.paymentMethod).toEqual([ERMC_NUM])
    })

    it('現金と手形の場合、正しい支払方法が設定される', async () => {
      const mockApiResponse = {
        order_number: 'ORD-001',
        branch_code: 'BR-001',
        order_id: '1',
        order_code: 'CODE-001',
        supplier_id: '100',
        supplier_name: 'テスト業者',
        order_name: 'テスト工事',
        credit_date: '2024-01-01',
        tax_category: 'TAXABLE_11' as const,
        tax_rate: 'STANDARD_10' as const,
        amount_pre_tax: 90000,
        amount_with_tax: 99000,
        qualified_business_number: '',
        invoice_number: '',
        invoice_date: '',
        recording_date: '2024-01-01',
        invoice_type: 'INITIAL' as const,
        category_id: 1,
        credit_method: 'CASH_AND_BILL' as const,
        expected_credit_date: null,
        bill_issue_date: null,
        bill_site_days: 0,
        bill_due_date: null,
        bill_ratio: null,
        acceptance_date: null,
        remarks: null,
      }
      mockGet.mockResolvedValue(mockApiResponse)

      const store = useCreditStore()
      await store.getCreditData('1')

      expect(store.formData.paymentMethod).toEqual([CASH_NUM, NOTE_PAYMENT_NUM])
    })

    it('APIエラーが発生した場合、エラーがスローされる', async () => {
      mockGet.mockRejectedValue(new Error('API Error'))

      const store = useCreditStore()
      await expect(store.getCreditData('1')).rejects.toThrow('API Error')
    })
  })

  describe('postCreditData', () => {
    it('入金データを正常に登録できる', async () => {
      mockPost.mockResolvedValue({})

      const store = useCreditStore()
      store.setFormData({
        ...initialCreditFormData,
        orderId: '1',
        branchCode: 'BR-001',
        supplierId: '100',
        orderNumber: 'ORD-001',
        creditDate: '2024-01-01',
        amountPreTax: 90000,
        amountWithTax: 99000,
        taxCategory: 'TAXABLE_11',
        taxRate: 'STANDARD_10',
        paymentMethod: [CASH_NUM],
      })

      await store.postCreditData()

      expect(mockPost).toHaveBeenCalledWith(
        '/v1/credits',
        expect.objectContaining({
          order_id: 1,
          branch_code: 'BR-001',
          supplier_id: 100,
          order_number: 'ORD-001',
          credit_date: '2024-01-01',
          amount_pre_tax: 90000,
          amount_with_tax: 99000,
          tax_category: 'TAXABLE_11',
          tax_rate: 'STANDARD_10',
          credit_method: 'CASH',
        })
      )
    })

    it('無効な支払方法の場合、エラーがスローされる', async () => {
      const store = useCreditStore()
      store.setFormData({
        ...initialCreditFormData,
        paymentMethod: [], // 空の配列
      })

      await expect(store.postCreditData()).rejects.toThrow(
        '出金方法が選択されていません。'
      )
    })
  })

  describe('putCreditData', () => {
    it('入金データを正常に更新できる', async () => {
      const mockResponse = { id: '1', updated: true }
      mockPut.mockResolvedValue(mockResponse)

      const store = useCreditStore()
      store.setFormData({
        ...initialCreditFormData,
        orderId: '1',
        branchCode: 'BR-001',
        supplierId: '100',
        paymentMethod: [CASH_NUM],
      })

      const result = await store.putCreditData('1')

      expect(mockPut).toHaveBeenCalledWith('/v1/credits/1', expect.any(Object))
      expect(result).toBe(mockResponse)
    })
  })

  describe('deleteCreditData', () => {
    it('入金データを正常に削除できる', async () => {
      mockDelete.mockResolvedValue({})

      const store = useCreditStore()
      await store.deleteCreditData('1')

      expect(mockDelete).toHaveBeenCalledWith('/v1/credits/1')
    })

    it('削除時にAPIエラーが発生した場合、エラーがスローされる', async () => {
      mockDelete.mockRejectedValue(new Error('Delete Error'))

      const store = useCreditStore()
      await expect(store.deleteCreditData('1')).rejects.toThrow('Delete Error')
    })
  })
})
