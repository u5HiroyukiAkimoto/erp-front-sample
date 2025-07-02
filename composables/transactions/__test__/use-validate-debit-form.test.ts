import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useValidateDebitForm } from '~/composables/transactions/use-validate-debit-form'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'

describe('useValidateDebitForm', () => {
  const { validate } = useValidateDebitForm()

  const createValidFormData = (): TransactionDebitFormData => ({
    orderNumber: 'ORDER-001',
    orderId: 123,
    orderCode: 'OC-001',
    categoryId: 1,
    constructionName: 'テスト工事',
    supplierId: 456,
    supplierName: '株式会社テスト',
    taxCategory: 'TAXABLE_31',
    taxRate: 'STANDARD_10',
    amountPreTax: 100000,
    amountWithTax: 110000,
    paymentMethod: [1], // 現金振込
    expectedDebitDate: '2024-01-20',
    billIssueDate: '',
    debitDate: '2024-01-15',
    siteData: null,
    billDueDate: '',
    billRatio: 0,
    remarks: '',
    invoiceIssueDate: '2024-01-01',
    invoiceNumber: 'INV-001',
    recordingDate: '2024-01-10',
    qualifiedBusinessNumber: 'T1234567890123',
  })

  describe('基本的な必須項目のバリデーション', () => {
    it('すべての必須項目が入力されている場合、エラーが発生しない', () => {
      const formData = ref(createValidFormData())
      const errors = validate(formData)

      expect(errors).toEqual([])
    })

    it('注文書番号が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        orderNumber: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('注文書番号')
    })

    it('オーダーIDが空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        orderId: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('オーダーID')
    })

    it('支払先が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        supplierId: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('支払先')
    })

    it('科目名が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        categoryId: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('科目名')
    })

    it('支払金額（税別）が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        amountPreTax: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('支払金額（税別）')
    })

    it('支払金額（税込）が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        amountWithTax: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('支払金額（税込）')
    })

    it('税率が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        taxRate: null,
      })
      const errors = validate(formData)

      expect(errors).toContain('税率')
    })

    it('支払方法が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [],
      })
      const errors = validate(formData)

      expect(errors).toContain('支払方法')
    })

    it('請求日が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        invoiceIssueDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('請求日')
    })

    it('計上日が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        recordingDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('計上日')
    })
  })

  describe('条件付き必須項目のバリデーション', () => {
    it('現金振込（1）が選択されている場合、支払予定日が必須', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [1], // 現金振込
        expectedDebitDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('支払予定日')
    })

    it('でんさい（2）が選択されている場合、発生日・サイト・支払期日・比率が必須', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [2], // でんさい
        billIssueDate: '',
        siteData: null,
        billDueDate: '',
        billRatio: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('発生日')
      expect(errors).toContain('サイト')
      expect(errors).toContain('支払期日')
      expect(errors).toContain('比率')
    })

    it('手形（3）が選択されている場合、発生日・サイト・支払期日・比率が必須', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [3], // 手形
        billIssueDate: '',
        siteData: null,
        billDueDate: '',
        billRatio: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('発生日')
      expect(errors).toContain('サイト')
      expect(errors).toContain('支払期日')
      expect(errors).toContain('比率')
    })

    it('現金振込とでんさいが両方選択されている場合、すべての条件付き必須項目が必要', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [1, 2], // 現金振込とでんさい
        expectedDebitDate: '',
        billIssueDate: '',
        siteData: null,
        billDueDate: '',
        billRatio: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('支払予定日')
      expect(errors).toContain('発生日')
      expect(errors).toContain('サイト')
      expect(errors).toContain('支払期日')
      expect(errors).toContain('比率')
    })

    it('現金振込のみが選択されている場合、でんさい・手形固有の項目は不要', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [1], // 現金振込のみ
        expectedDebitDate: '2024-01-20',
        billIssueDate: '',
        siteData: null,
        billDueDate: '',
        billRatio: 0,
      })
      const errors = validate(formData)

      // 現金振込固有の必須項目以外はエラーにならない
      expect(errors).not.toContain('発生日')
      expect(errors).not.toContain('サイト')
      expect(errors).not.toContain('支払期日')
      expect(errors).not.toContain('比率')
    })

    it('"-"は空値として扱われエラーになる', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [2], // でんさい
        billIssueDate: '-',
        siteData: null,
        billDueDate: '-',
        billRatio: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('発生日')
      expect(errors).toContain('支払期日')
    })

    it('値が0の場合も空値として扱われエラーになる', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [2], // でんさい
        billRatio: 0,
        siteData: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('比率')
      expect(errors).toContain('サイト')
    })
  })

  describe('配列の値のバリデーション', () => {
    it('配列が空の場合はエラーになる', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [],
      })
      const errors = validate(formData)

      expect(errors).toContain('支払方法')
    })
  })

  describe('複数のエラーが同時に発生する場合', () => {
    it('複数の必須項目が不足している場合、すべてのエラーメッセージが返される', () => {
      const formData = ref({
        ...createValidFormData(),
        orderNumber: '',
        supplierId: '',
        categoryId: '' as unknown as number,
        paymentMethod: [1], // 現金振込
        expectedDebitDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('注文書番号')
      expect(errors).toContain('支払先')
      expect(errors).toContain('科目名')
      expect(errors).toContain('支払予定日')
      expect(errors.length).toBeGreaterThan(3)
    })
  })
})
