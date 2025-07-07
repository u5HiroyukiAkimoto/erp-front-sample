import dayjs from 'dayjs'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type {
  GetDebitApiResponse,
  PostDebitApiRequest,
} from '@/stores/transactions/types/api'

// フォームデータの初期値
export const initialDebitFormData: TransactionDebitFormData = {
  orderNumber: '',
  orderId: '',
  orderCode: '',
  categoryId: 1,
  constructionName: '',
  supplierId: '',
  supplierName: '',
  amountPreTax: null,
  amountWithTax: null,
  taxCategory: null,
  taxRate: null,
  qualifiedBusinessNumber: '',
  expectedDebitDate: '',
  billIssueDate: '',
  billDueDate: '',
  invoiceIssueDate: '',
  invoiceNumber: '',
  recordingDate: '',
  debitDate: '',
  paymentMethod: [CASH_NUM],
  billRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionDebitFormData>({ ...initialDebitFormData })

  const updateConstructionName = (constructionName: string) => {
    formData.value.constructionName = constructionName
  }

  // 税区分を更新するアクション
  const updateTaxCategory = (
    taxCategory: TransactionDebitFormData['taxCategory']
  ) => {
    formData.value.taxCategory = taxCategory
  }

  // 税率を更新するアクション
  const updateTaxRate = (taxRate: TransactionDebitFormData['taxRate']) => {
    formData.value.taxRate = taxRate
  }

  // 支払予定日を更新するアクション
  const updateExpectedDebitDate = (expectedDebitDate: string) => {
    formData.value.expectedDebitDate = expectedDebitDate
  }

  // 適格事業者番号を更新するアクション
  const updateQualifiedBusinessNumber = (
    qualifiedBusinessNumber: TransactionDebitFormData['qualifiedBusinessNumber']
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
    formData.value = { ...initialDebitFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionDebitFormData) => {
    formData.value = { ...data }
  }

  // debit_category を number の配列に変換する
  const convertDebitCategoryToNumbers = (
    debitCategory: GetDebitApiResponse['debit_method']
  ): number[] => {
    const paymentMethod: number[] = []

    if (debitCategory === 'CASH') {
      paymentMethod.push(CASH_NUM)
    } else if (debitCategory === 'ELECTRONIC_BILL') {
      paymentMethod.push(ERMC_NUM)
    } else if (debitCategory === 'BILL') {
      paymentMethod.push(NOTE_PAYMENT_NUM)
    } else if (debitCategory === 'CASH_AND_BILL') {
      paymentMethod.push(CASH_NUM, NOTE_PAYMENT_NUM)
    } else if (debitCategory === 'CASH_AND_ELECTRONIC_BILL') {
      paymentMethod.push(CASH_NUM, ERMC_NUM)
    }

    return paymentMethod
  }

  // // debit_category を文字列に変換する
  const convertDebitCategoryToString = (
    paymentMethod: number[]
  ): GetDebitApiResponse['debit_method'] | '' => {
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

  // 出金情報を取得 (GET)
  const getDebitData = async (id: string): Promise<void> => {
    const apiData = await $fetch<GetDebitApiResponse>(`/v1/debits/${id}`, {
      method: 'GET',
      baseURL: runtimeConfig.public.config.baseURL,
    })

    // apiData.debit_categoryをnumberの配列に変換する
    const paymentMethod = convertDebitCategoryToNumbers(apiData.debit_method)

    formData.value = {
      orderNumber: apiData.order_number,
      orderId: apiData.order_id,
      orderCode: apiData.order_code,
      categoryId: apiData.category_id,
      constructionName: apiData.order_name,
      supplierId: apiData.supplier_id,
      supplierName: apiData.supplier_name,
      amountPreTax: apiData.amount_pre_tax,
      amountWithTax: apiData.amount_with_tax,
      taxCategory: apiData.tax_category,
      taxRate: apiData.tax_rate,
      qualifiedBusinessNumber: apiData.qualified_business_number,
      expectedDebitDate: apiData.expected_debit_date,
      debitDate: apiData.debit_date,
      invoiceIssueDate: apiData.invoice_issue_date,
      invoiceNumber: apiData.invoice_number,
      recordingDate: apiData.recording_date,
      paymentMethod,
      billIssueDate: apiData.bill_issue_date,
      billDueDate: apiData.bill_due_date,
      billRatio: apiData.bill_ratio,
      siteData: apiData.bill_site_days,
      remarks: apiData.remarks,
    }
  }

  const convertDebitSaveParams = (
    data: TransactionDebitFormData
  ): PostDebitApiRequest => {
    const debitMethod = convertDebitCategoryToString(data.paymentMethod)
    if (!debitMethod) {
      throw new Error('出金方法が選択されていません。')
    }

    const convertDate = (date: string): string => {
      if (!date) return ''
      return dayjs(date).format('YYYY-MM-DD')
    }

    const params: PostDebitApiRequest = {
      order_number: data.orderNumber,
      order_id: Number(data.orderId),
      supplier_id: Number(data.supplierId),
      category_id: data.categoryId,
      amount_pre_tax: Number(data.amountPreTax),
      amount_with_tax: Number(data.amountWithTax),
      tax_category: data.taxCategory as GetDebitApiResponse['tax_category'],
      tax_rate:
        data.taxCategory === 'NON_TAXABLE_0' ? '' : (data.taxRate as TaxRate),
      qualified_business_number: data.qualifiedBusinessNumber,
      expected_debit_date: convertDate(data.expectedDebitDate),
      debit_date: convertDate(data.debitDate),
      debit_method: debitMethod,
      bill_issue_date: convertDate(data.billIssueDate),
      bill_due_date: convertDate(data.billDueDate),
      bill_ratio: data.billRatio,
      bill_site_days: data.siteData,
      invoice_number: data.invoiceNumber,
      invoice_issue_date: convertDate(data.invoiceIssueDate),
      recording_date: convertDate(data.recordingDate),
      remarks: data.remarks,
      employee_id: 0, // FIXME: 後でログインユーザーのIDを取得するように変更
    }

    return params
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    const params = convertDebitSaveParams(formData.value)
    const responseData = await $fetch('/v1/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: params,
    })
    return responseData
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    const params = convertDebitSaveParams(formData.value)
    const responseData = await $fetch(`/v1/debits/${id}`, {
      method: 'PUT',
      baseURL: runtimeConfig.public.config.baseURL,
      body: params,
    })
    return responseData
  }

  // 出金情報を削除 (DELETE)
  const deleteDebitData = async (id: string): Promise<void> => {
    await $fetch(`/v1/debits/${id}`, {
      method: 'DELETE',
      baseURL: runtimeConfig.public.config.baseURL,
    })
  }

  return {
    formData,
    updateConstructionName,
    updateTaxCategory,
    updateTaxRate,
    updateExpectedDebitDate,
    updateBillFields,
    updateQualifiedBusinessNumber,
    updateAmountWithTax,
    updateAmountPreTax,
    resetForm,
    setFormData,
    getDebitData,
    postDebitData,
    putDebitData,
    deleteDebitData,
  }
})
