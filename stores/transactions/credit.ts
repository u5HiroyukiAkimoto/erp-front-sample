import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import type {
  CreditApiResponse,
  // PaymentCategory,
} from '@/stores/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionCreditFormData = {
  orderNumber: '',
  orderId: '',
  customerName: '',
  constructionName: '',
  amountExTax: '',
  taxRate: '10%',
  amountIncTax: '',
  qualifiedBusinessNumber: '',
  invoiceNumber: '',
  invoiceDate: '',
  recordingDate: '',
  invoiceType: '着手金',
  categoryId: 1,
  // 入金方法
  paymentMethod: [],
  expectedCreditDate: '',
  occurrenceDate: '', // 発生日
  siteData: 0,
  paymentDueDate: '', // 支払期日
  paymentRatio: 0,
  inspectionDate: '',
  remarks: '',
}

export const useCreditStore = defineStore('credit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionCreditFormData>({ ...initialFormData })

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
        formData.value.occurrenceDate = ''
        formData.value.siteData = 0
        formData.value.paymentDueDate = ''
        formData.value.paymentRatio = 0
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
    try {
      const apiData = await $fetch<CreditApiResponse>(`/v1/credits/${id}`, {
        method: 'GET',
        baseURL: runtimeConfig.public.config.baseURL,
      })

      // apiData.debit_categoryをnumberの配列に変換する
      const paymentMethod = convertCreditCategoryToNumbers(
        apiData.credit_category
      )

      formData.value = {
        orderNumber: apiData.order_number || '',
        orderId: '', // FIXME: debit.tsでは order_id を使っているが、credit のレスポンスには存在しないため空文字列に設定
        customerName: apiData.supplier_name || '', // supplier_name を customerName にマッピング
        constructionName: apiData.order_name || '', // FIXME: APIレスポンスに該当なし。API修正待ち（swaggerには記載あり「order_name」）
        amountExTax: String(apiData.amount_pre_tax),
        taxRate:
          apiData.tax_category === '課税' ? `${apiData.tax_rate}%` : '非課税', // tax_category と tax_rate を組み合わせて表示
        amountIncTax: String(apiData.amount_with_tax),
        qualifiedBusinessNumber: `${apiData.qualified_business_number}`,
        invoiceNumber: String(apiData.invoice_number),
        invoiceDate: apiData.invoice_date || '',
        recordingDate: apiData.recording_date || '',
        invoiceType: apiData.invoice_type || '',
        categoryId: apiData.category_id,
        paymentMethod,
        expectedCreditDate: apiData.expected_credit_date || '',
        occurrenceDate: '', // 発生日 FIXME: APIレスポンスに該当なし。API修正待ち
        siteData: apiData.site_days,
        paymentDueDate: '', // 支払期日 FIXME: APIレスポンスに該当なし。API修正待ち
        paymentRatio: apiData.electronic_bill_ratio,
        inspectionDate: apiData.acceptance_date, // FIXME: 適切か確認する。acceptance_date を inspectionDate にマッピング
        remarks: apiData.remarks || '',
      }
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 入金情報を登録 (POST)
  const postCreditData = async (): Promise<void> => {
    try {
      await $fetch<{}>('/v1/credits', {
        method: 'POST',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      })
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 入金情報を更新 (PUT)
  const putCreditData = async (id: string) => {
    try {
      const responseData = await $fetch<{}>(`/v1/credits/${id}`, {
        method: 'PUT',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      })
      return responseData
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const deleteCreditData = async (id: string): Promise<void> => {
    try {
      await $fetch(`/v1/credits/${id}`, {
        method: 'DELETE',
        baseURL: runtimeConfig.public.config.baseURL,
      })
    } catch (error) {
      return Promise.reject(error)
    }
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
