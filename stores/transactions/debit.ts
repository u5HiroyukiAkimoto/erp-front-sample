import dayjs from 'dayjs'
// 支払方法関連の定数は廃止されたため不要
// import {
//   CASH_NUM,
//   ERMC_NUM,
//   NOTE_PAYMENT_NUM,
// } from '~/constants/transactions/form'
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
  billRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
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

  // 支払方法は廃止されたため、APIマッピングは不要

  // 出金情報を取得 (GET)
  const getDebitData = async (id: string): Promise<void> => {
    const apiData = await get<GetDebitApiResponse>(`/v1/debits/${id}`)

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
      taxRate:
        apiData.tax_category === 'NON_TAXABLE_0'
          ? 'NON_TAXABLE_0'
          : apiData.tax_rate,
      qualifiedBusinessNumber: apiData.qualified_business_number,
      expectedDebitDate: apiData.expected_debit_date,
      debitDate: apiData.debit_date,
      invoiceIssueDate: apiData.invoice_issue_date,
      invoiceNumber: apiData.invoice_number,
      recordingDate: apiData.recording_date,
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
    // 支払方法は廃止のため、debit_method の送信は行わない

    const convertDate = (date: string): string => {
      if (!date) return ''
      return dayjs(date).format('YYYY-MM-DD')
    }

    const params: PostDebitApiRequest = {
      // 当面の互換性のため既定値 'CASH' を送信します。APIが更新されたら空文字または省略へ変更してください。
      debit_method: 'CASH',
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
      bill_issue_date: convertDate(data.billIssueDate),
      bill_due_date: convertDate(data.billDueDate),
      bill_ratio: data.billRatio,
      bill_site_days: data.siteData,
      invoice_number: data.invoiceNumber,
      invoice_issue_date: convertDate(data.invoiceIssueDate),
      recording_date: convertDate(data.recordingDate),
      remarks: data.remarks,
    }

    return params
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    const params = convertDebitSaveParams(formData.value)
    const responseData = await post('/v1/debits', params)
    return responseData
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    const params = convertDebitSaveParams(formData.value)
    const responseData = await put(`/v1/debits/${id}`, params)
    return responseData
  }

  // 出金情報を削除 (DELETE)
  const deleteDebitData = async (id: string): Promise<void> => {
    await del(`/v1/debits/${id}`)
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
