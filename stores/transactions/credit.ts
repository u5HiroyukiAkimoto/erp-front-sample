import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import type {
  GetCreditApiResponse,
  // PaymentCategory,
} from '@/stores/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionCreditFormData = {
  orderNumber: '',
  orderId: '',
  branchCode: '',
  supplierId: '',
  supplierName: '',
  constructionName: '',
  taxCategory: null,
  taxRate: null,
  amountPreTax: 0,
  amountWithTax: 0,
  qualifiedBusinessNumber: '',
  invoiceNumber: '',
  invoiceDate: '',
  recordingDate: '',
  invoiceType: '着手金',
  categoryId: 1,
  // 入金方法
  paymentMethod: [],
  expectedCreditDate: '',
  billIssueDate: '', // 発生日
  siteData: 0,
  billDueDate: '', // 支払期日
  billRatio: 0,
  acceptanceDate: '',
  remarks: '',
}

export const useCreditStore = defineStore('credit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionCreditFormData>({ ...initialFormData })

  // 税率の変更を監視
  watch(
    () => formData.value.taxRate,
    (newVal) => {
      if (newVal === 'NON_TAXABLE_0') {
        formData.value.taxCategory = 'NON_TAXABLE_0'
      } else {
        formData.value.taxCategory = 'TAXABLE_11'
      }
    },
    { immediate: true }
  )
  // 適格事業者番号の変更を監視
  watch(
    () => formData.value.qualifiedBusinessNumber,
    (newVal) => {
      if (newVal) return
      formData.value.taxRate = null
    },
    { immediate: true }
  )

  // 入金方法の変更を監視
  watch(
    () => formData.value.paymentMethod,
    (newVal) => {
      if (newVal === undefined) return

      const newIncludesCash = newVal.includes(CASH_NUM)
      const newIncludesERMC = newVal.includes(ERMC_NUM)
      const newIncludesNotePayment = newVal.includes(NOTE_PAYMENT_NUM)

      // 現金のみ、または現金と何か、の場合、入金予定日をクリアしない
      // それ以外（手形のみ、でんさいのみ）はクリア
      if (
        !(newIncludesCash && newVal.length > 0) &&
        (newIncludesERMC || newIncludesNotePayment) &&
        newVal.length <= 1
      ) {
        formData.value.expectedCreditDate = ''
      }

      // 手形またはでんさいが含まれていない場合、関連フィールドをクリア
      if (!newIncludesNotePayment && !newIncludesERMC) {
        formData.value.billIssueDate = '-'
        formData.value.siteData = 0
        formData.value.billDueDate = '-'
        formData.value.billRatio = 0
      }
    },
    { deep: true }
  )

  const updateConstructionName = (constructionName: string) => {
    formData.value.constructionName = constructionName
  }

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionCreditFormData) => {
    formData.value = { ...data }
  }

  // credit_category を number の配列に変換する
  const convertCreditCategoryToNumbers = (creditCategory: string): number[] => {
    const paymentMethod: number[] = []
    if (creditCategory.includes('CASH')) paymentMethod.push(CASH_NUM)
    if (creditCategory.includes('ELECTRONIC_BILL')) paymentMethod.push(ERMC_NUM)
    if (creditCategory.includes('BILL')) paymentMethod.push(NOTE_PAYMENT_NUM)
    return paymentMethod
  }

  // // credit_category を文字列に変換する
  // const convertCreditCategoryToString = (
  //   paymentMethod: number[]
  // ): PaymentCategory | '' => {
  //   const hasCash = paymentMethod.includes(CASH_NUM)
  //   const hasERMC = paymentMethod.includes(ERMC_NUM)
  //   const hasNotePayment = paymentMethod.includes(NOTE_PAYMENT_NUM)

  //   if (hasCash && hasNotePayment && !hasERMC) {
  //     return 'CASH_AND_BILL'
  //   }
  //   if (hasCash && hasERMC && !hasNotePayment) {
  //     return 'CASH_AND_ELECTRONIC_BILL'
  //   }
  //   if (hasCash && !hasERMC && !hasNotePayment) {
  //     return 'CASH'
  //   }
  //   if (!hasCash && hasERMC && !hasNotePayment) {
  //     return 'ELECTRONIC_BILL'
  //   }
  //   if (!hasCash && !hasERMC && hasNotePayment) {
  //     return 'BILL'
  //   }
  //   return ''
  // }

  // 入金情報を取得 (GET)
  const getCreditData = async (id: string): Promise<void> => {
    const apiData = await $fetch<GetCreditApiResponse>(`/v1/credits/${id}`, {
      method: 'GET',
      baseURL: runtimeConfig.public.config.baseURL,
    })

    // apiData.debit_categoryをnumberの配列に変換する
    const paymentMethod = convertCreditCategoryToNumbers(apiData.credit_method)

    formData.value = {
      orderNumber: apiData.order_number,
      branchCode: apiData.branch_code,
      orderId: apiData.order_id,
      supplierId: apiData.supplier_id,
      supplierName: apiData.supplier_name,
      constructionName: apiData.order_name,
      taxCategory: apiData.tax_category,
      taxRate: apiData.tax_rate,
      amountPreTax: apiData.amount_pre_tax,
      amountWithTax: apiData.amount_with_tax,
      qualifiedBusinessNumber: apiData.qualified_business_number,
      invoiceNumber: apiData.invoice_number,
      invoiceDate: apiData.invoice_date,
      recordingDate: apiData.recording_date,
      invoiceType: apiData.invoice_type,
      categoryId: apiData.category_id,
      paymentMethod,
      expectedCreditDate: apiData.expected_credit_date || '',
      billIssueDate: apiData.bill_issue_date || '', // 発生日
      siteData: apiData.bill_site_days,
      billDueDate: apiData.bill_due_date || '',
      billRatio: apiData.bill_ratio || 0,
      acceptanceDate: apiData.acceptance_date || '',
      remarks: apiData.remarks || '',
    }
  }

  // 入金情報を登録 (POST)
  const postCreditData = async (): Promise<void> => {
    // FIXME: 税率は非課税の場合空文字に設定する

    await $fetch<{}>('/v1/credits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })
  }

  // 入金情報を更新 (PUT)
  const putCreditData = async (id: string) => {
    const responseData = await $fetch<{}>(`/v1/credits/${id}`, {
      method: 'PUT',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })
    return responseData
  }

  const deleteCreditData = async (id: string): Promise<void> => {
    await $fetch(`/v1/credits/${id}`, {
      method: 'DELETE',
      baseURL: runtimeConfig.public.config.baseURL,
    })
  }

  return {
    formData,
    updateConstructionName,
    resetForm,
    setFormData,
    getCreditData,
    postCreditData,
    putCreditData,
    deleteCreditData,
  }
})
