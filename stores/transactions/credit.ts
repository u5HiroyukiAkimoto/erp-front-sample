import dayjs from 'dayjs'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import type {
  GetCreditApiResponse,
  PostCreditApiRequest,
} from '@/stores/transactions/types/api'

// フォームデータの初期値
export const initialCreditFormData: TransactionCreditFormData = {
  orderNumber: '',
  orderId: '',
  orderCode: '',
  branchCode: '',
  creditDate: '',
  supplierId: '',
  supplierName: '',
  constructionName: '',
  taxCategory: null,
  taxRate: null,
  amountPreTax: null,
  amountWithTax: null,
  // 中間金関連の金額情報
  interimWipReceivedWithTax: null,
  interimWipReceivedPreTax: null,
  interimCompletedWorkWithTax: null,
  interimCompletedWorkPreTax: null,
  qualifiedBusinessNumber: '',
  invoiceNumber: '',
  invoiceDate: '',
  recordingDate: '',
  invoiceTypeId: 1,
  categoryId: 1,
  // 入金方法
  paymentMethod: [CASH_NUM],
  // 現金・でんさい/手形の金額情報
  cashAmountWithTax: null,
  cashAmountPreTax: null,
  billAmountWithTax: null,
  billAmountPreTax: null,
  billCreditConfirmationDate: '',
  expectedCreditDate: '',
  billIssueDate: '', // 発生日
  siteData: 0,
  billDueDate: '', // 支払期日
  billRatio: 0,
  acceptanceDate: '',
  remarks: '',
}

export const useCreditStore = defineStore('credit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const formData = ref<TransactionCreditFormData>({ ...initialCreditFormData })

  const updateConstructionName = (constructionName: string) => {
    formData.value.constructionName = constructionName
  }

  // 税区分を更新するアクション
  const updateTaxCategory = (
    taxCategory: TransactionCreditFormData['taxCategory']
  ) => {
    formData.value.taxCategory = taxCategory
  }

  // 税率を更新するアクション
  const updateTaxRate = (taxRate: TransactionCreditFormData['taxRate']) => {
    formData.value.taxRate = taxRate
  }

  // 現金入金予定日を更新するアクション
  const updateExpectedCreditDate = (expectedCreditDate: string) => {
    formData.value.expectedCreditDate = expectedCreditDate
  }

  // 適格事業者番号を更新するアクション
  const updateQualifiedBusinessNumber = (
    qualifiedBusinessNumber: TransactionCreditFormData['qualifiedBusinessNumber']
  ) => {
    formData.value.qualifiedBusinessNumber = qualifiedBusinessNumber
  }

  // 請求金額（税込）を更新するアクション
  const updateAmountWithTax = (amountWithTax: number) => {
    formData.value.amountWithTax = amountWithTax
  }

  // 請求金額（税抜）を更新するアクション
  const updateAmountPreTax = (amountPreTax: number) => {
    formData.value.amountPreTax = amountPreTax
  }

  // 中間金関連の金額を更新するアクション
  const updateInterimWipReceivedWithTax = (amount: number | null) => {
    formData.value.interimWipReceivedWithTax = amount
  }

  const updateInterimWipReceivedPreTax = (amount: number | null) => {
    formData.value.interimWipReceivedPreTax = amount
  }

  const updateInterimCompletedWorkWithTax = (amount: number | null) => {
    formData.value.interimCompletedWorkWithTax = amount
  }

  const updateInterimCompletedWorkPreTax = (amount: number | null) => {
    formData.value.interimCompletedWorkPreTax = amount
  }

  // 現金・でんさい/手形の金額を更新するアクション
  const updateCashAmountWithTax = (amount: number | null) => {
    formData.value.cashAmountWithTax = amount
  }

  const updateCashAmountPreTax = (amount: number | null) => {
    formData.value.cashAmountPreTax = amount
  }

  const updateBillAmountWithTax = (amount: number | null) => {
    formData.value.billAmountWithTax = amount
  }

  const updateBillAmountPreTax = (amount: number | null) => {
    formData.value.billAmountPreTax = amount
  }

  // 手形関連フィールドを更新するアクション
  const updateBillFields = (fields: {
    billIssueDate?: string
    siteData?: number
    billDueDate?: string
    billRatio?: number
  }) => {
    if (fields.billIssueDate !== undefined) {
      formData.value.billIssueDate = fields.billIssueDate
    }
    if (fields.siteData !== undefined) {
      formData.value.siteData = fields.siteData
    }
    if (fields.billDueDate !== undefined) {
      formData.value.billDueDate = fields.billDueDate
    }
    if (fields.billRatio !== undefined) {
      formData.value.billRatio = fields.billRatio
    }
  }

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialCreditFormData }
  }

  const convertCreditCategoryToNumbers = (creditCategory: string): number[] => {
    switch (creditCategory) {
      case 'CASH':
        return [CASH_NUM]
      case 'BILL':
        return [NOTE_PAYMENT_NUM]
      case 'ELECTRONIC_BILL':
        return [ERMC_NUM]
      case 'CASH_AND_BILL':
        return [CASH_NUM, NOTE_PAYMENT_NUM]
      case 'CASH_AND_ELECTRONIC_BILL':
        return [CASH_NUM, ERMC_NUM]
      default:
        return []
    }
  }

  // // credit_category を文字列に変換する
  const convertCreditCategoryToString = (
    paymentMethod: number[]
  ): PaymentCategory | '' => {
    const hasCash = paymentMethod.includes(CASH_NUM)
    const hasERMC = paymentMethod.includes(ERMC_NUM)
    const hasNotePayment = paymentMethod.includes(NOTE_PAYMENT_NUM)

    if (hasCash && hasNotePayment && !hasERMC) {
      return 'CASH_AND_BILL'
    }
    if (hasCash && hasERMC && !hasNotePayment) {
      return 'CASH_AND_ELECTRONIC_BILL'
    }
    if (hasCash && !hasERMC && !hasNotePayment) {
      return 'CASH'
    }
    if (!hasCash && hasERMC && !hasNotePayment) {
      return 'ELECTRONIC_BILL'
    }
    if (!hasCash && !hasERMC && hasNotePayment) {
      return 'BILL'
    }
    return ''
  }

  // 入金情報を取得 (GET)
  const getCreditData = async (id: string): Promise<void> => {
    const apiData = await get<GetCreditApiResponse>(`/v1/credits/${id}`)

    // apiData.debit_categoryをnumberの配列に変換する
    const paymentMethod = convertCreditCategoryToNumbers(apiData.credit_method)

    formData.value = {
      orderNumber: apiData.order_number,
      branchCode: apiData.branch_code,
      orderId: apiData.order_id,
      orderCode: apiData.order_code,
      supplierId: apiData.supplier_id,
      supplierName: apiData.supplier_name,
      constructionName: apiData.order_name,
      creditDate: apiData.credit_date,
      taxCategory: apiData.tax_category,
      taxRate:
        apiData.tax_category === 'NON_TAXABLE_0'
          ? 'NON_TAXABLE_0'
          : apiData.tax_rate,
      amountPreTax: apiData.amount_pre_tax,
      amountWithTax: apiData.amount_with_tax,
      // 中間金関連の金額情報
      interimWipReceivedWithTax: apiData.interim_wip_received_with_tax,
      interimWipReceivedPreTax: apiData.interim_wip_received_pre_tax,
      interimCompletedWorkWithTax: apiData.interim_completed_work_with_tax,
      interimCompletedWorkPreTax: apiData.interim_completed_work_pre_tax,
      qualifiedBusinessNumber: apiData.qualified_business_number,
      invoiceNumber: apiData.invoice_number,
      invoiceDate: apiData.invoice_date,
      recordingDate: apiData.recording_date,
      invoiceTypeId: apiData.invoice_type_id,
      categoryId: apiData.category_id,
      paymentMethod,
      // 現金・でんさい/手形の金額情報
      cashAmountWithTax: apiData.cash_amount_with_tax,
      cashAmountPreTax: apiData.cash_amount_pre_tax,
      billAmountWithTax: apiData.bill_amount_with_tax,
      billAmountPreTax: apiData.bill_amount_pre_tax,
      billCreditConfirmationDate: apiData.bill_credit_date || '',
      expectedCreditDate: apiData.expected_credit_date || '',
      billIssueDate: apiData.bill_issue_date || '', // 発生日
      siteData: apiData.bill_site_days,
      billDueDate: apiData.bill_due_date || '',
      billRatio: apiData.bill_ratio || 0,
      acceptanceDate: apiData.acceptance_date || '',
      remarks: apiData.remarks || '',
    }
  }

  const setFormData = (data: Partial<TransactionCreditFormData>) => {
    formData.value = {
      ...initialCreditFormData,
      ...data,
      paymentMethod: data.paymentMethod ?? initialCreditFormData.paymentMethod,
    }
  }

  const convertCreditSaveParams = (
    data: TransactionCreditFormData
  ): PostCreditApiRequest => {
    const debitMethod = convertCreditCategoryToString(data.paymentMethod)
    if (!debitMethod) {
      throw new Error('出金方法が選択されていません。')
    }

    const convertDate = (date: string): string => {
      if (!date || date === '-') return ''
      return dayjs(date).format('YYYY-MM-DD')
    }

    const params: PostCreditApiRequest = {
      order_id: Number(data.orderId),
      branch_code: data.branchCode,
      supplier_id: Number(data.supplierId),
      order_number: data.orderNumber,
      credit_date: convertDate(data.creditDate),
      amount_pre_tax: Number(data.amountPreTax),
      amount_with_tax: Number(data.amountWithTax),
      interim_wip_received_with_tax: data.interimWipReceivedWithTax
        ? Number(data.interimWipReceivedWithTax)
        : null,
      interim_wip_received_pre_tax: data.interimWipReceivedPreTax
        ? Number(data.interimWipReceivedPreTax)
        : null,
      interim_completed_work_with_tax: data.interimCompletedWorkWithTax
        ? Number(data.interimCompletedWorkWithTax)
        : null,
      interim_completed_work_pre_tax: data.interimCompletedWorkPreTax
        ? Number(data.interimCompletedWorkPreTax)
        : null,
      tax_category: data.taxCategory as GetCreditApiResponse['tax_category'],
      tax_rate:
        data.taxCategory === 'NON_TAXABLE_0' ? '' : (data.taxRate as TaxRate),
      qualified_business_number: data.qualifiedBusinessNumber,
      invoice_number: data.invoiceNumber,
      invoice_date: convertDate(data.invoiceDate),
      acceptance_date: convertDate(data.acceptanceDate),
      recording_date: convertDate(data.recordingDate),
      expected_credit_date: convertDate(data.expectedCreditDate),
      invoice_type_id: data.invoiceTypeId,
      credit_method: debitMethod,
      cash_amount_with_tax: data.cashAmountWithTax
        ? Number(data.cashAmountWithTax)
        : null,
      cash_amount_pre_tax: data.cashAmountPreTax
        ? Number(data.cashAmountPreTax)
        : null,
      bill_amount_with_tax: data.billAmountWithTax
        ? Number(data.billAmountWithTax)
        : null,
      bill_amount_pre_tax: data.billAmountPreTax
        ? Number(data.billAmountPreTax)
        : null,
      bill_issue_date: convertDate(data.billIssueDate),
      bill_site_days: data.siteData,
      bill_due_date: convertDate(data.billDueDate),
      bill_ratio: data.billRatio,
      bill_credit_date: convertDate(data.billCreditConfirmationDate),
      remarks: data.remarks,
    }

    return params
  }

  // 入金情報を登録 (POST)
  const postCreditData = async (): Promise<void> => {
    const params = convertCreditSaveParams(formData.value)
    console.log(params)
    await post('/v1/credits', params)
  }

  const postCreditDataWithRow = async (
    row: Partial<TransactionCreditFormData>
  ) => {
    // 既存の setFormData を利用して formData にマージ
    setFormData(row)
    const params = convertCreditSaveParams(formData.value)
    await post('/v1/credits', params)
  }

  // 入金情報を更新 (PUT)
  const putCreditData = async (id: string) => {
    const params = convertCreditSaveParams(formData.value)
    const responseData = await put(`/v1/credits/${id}`, params)
    return responseData
  }

  const deleteCreditData = async (id: string): Promise<void> => {
    await del(`/v1/credits/${id}`)
  }

  return {
    formData,
    setFormData,
    updateConstructionName,
    updateTaxCategory,
    updateTaxRate,
    updateExpectedCreditDate,
    updateQualifiedBusinessNumber,
    updateAmountWithTax,
    updateAmountPreTax,
    updateInterimWipReceivedWithTax,
    updateInterimWipReceivedPreTax,
    updateInterimCompletedWorkWithTax,
    updateInterimCompletedWorkPreTax,
    updateCashAmountWithTax,
    updateCashAmountPreTax,
    updateBillAmountWithTax,
    updateBillAmountPreTax,
    updateBillFields,
    resetForm,
    postCreditDataWithRow,
    getCreditData,
    postCreditData,
    putCreditData,
    deleteCreditData,
  }
})
