import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useValidateCreditForm } from '~/composables/transactions/use-validate-credit-form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

describe('useValidateCreditForm', () => {
  const { validate } = useValidateCreditForm()

  const createValidFormData = (): TransactionCreditFormData => ({
    orderNumber: 'ORDER-001',
    orderId: 123,
    branchCode: 'BR001',
    orderCode: 'OC-001',
    supplierId: 456,
    supplierName: '株式会社テスト',
    constructionName: 'テスト工事',
    taxCategory: 'TAXABLE_11',
    taxRate: 'STANDARD_10',
    amountPreTax: 100000,
    amountWithTax: 110000,
    creditDate: '2024-01-15',
    qualifiedBusinessNumber: 'T1234567890123',
    invoiceNumber: 'INV-001',
    invoiceDate: '2024-01-01',
    recordingDate: '2024-01-10',
    invoiceType: 'INITIAL',
    categoryId: 1,
    paymentMethod: [1], // 現金振込
    expectedCreditDate: '2024-01-20',
    billIssueDate: '',
    siteData: null,
    billDueDate: '',
    billRatio: 0,
    acceptanceDate: '2024-01-05',
    remarks: '',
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

      expect(errors).toContain('オーダーID/物件ID')
    })

    it('顧客名が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        supplierId: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('顧客名')
    })

    it('工事名が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        constructionName: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('工事名')
    })

    it('請求金額（税別）が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        amountPreTax: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('請求金額（税別）')
    })

    it('税率が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        taxRate: null,
      })
      const errors = validate(formData)

      expect(errors).toContain('税率')
    })

    it('請求金額（税込）が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        amountWithTax: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('請求金額（税込）')
    })

    it('請求書番号が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        invoiceNumber: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('請求書番号')
    })

    it('請求日が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        invoiceDate: '',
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

    it('請求の種別が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        invoiceType: '' as unknown as 'INITIAL',
      })
      const errors = validate(formData)

      expect(errors).toContain('請求の種別')
    })

    it('科目名が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        categoryId: '' as unknown as number,
      })
      const errors = validate(formData)

      expect(errors).toContain('科目名')
    })

    it('入金方法が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [],
      })
      const errors = validate(formData)

      expect(errors).toContain('入金方法')
    })

    it('検収日が空の場合、エラーが発生する', () => {
      const formData = ref({
        ...createValidFormData(),
        acceptanceDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('検収日')
    })
  })

  describe('条件付き必須項目のバリデーション', () => {
    it('現金振込（1）が選択されている場合、入金予定日が必須', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [1], // 現金振込
        expectedCreditDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('入金予定日')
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
        expectedCreditDate: '',
        billIssueDate: '',
        siteData: null,
        billDueDate: '',
        billRatio: 0,
      })
      const errors = validate(formData)

      expect(errors).toContain('入金予定日')
      expect(errors).toContain('発生日')
      expect(errors).toContain('サイト')
      expect(errors).toContain('支払期日')
      expect(errors).toContain('比率')
    })

    it('現金振込のみが選択されている場合、でんさい・手形固有の項目は不要', () => {
      const formData = ref({
        ...createValidFormData(),
        paymentMethod: [1], // 現金振込のみ
        expectedCreditDate: '2024-01-20',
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
  })

  describe('複数のエラーが同時に発生する場合', () => {
    it('複数の必須項目が不足している場合、すべてのエラーメッセージが返される', () => {
      const formData = ref({
        ...createValidFormData(),
        orderNumber: '',
        supplierId: '',
        constructionName: '',
        paymentMethod: [1], // 現金振込
        expectedCreditDate: '',
      })
      const errors = validate(formData)

      expect(errors).toContain('注文書番号')
      expect(errors).toContain('顧客名')
      expect(errors).toContain('工事名')
      expect(errors).toContain('入金予定日')
      expect(errors.length).toBeGreaterThan(3)
    })
  })
})
