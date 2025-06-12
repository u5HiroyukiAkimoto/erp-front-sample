import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import type { CreditApiResponse } from '@/components/containers/transactions/types/api'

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
  expectedCreditDate: '',
  invoiceType: '着手金',
  categoryId: 1,
  paymentMethod: [],
  paymentRatio: 0,
  inspectionDate: '',
  siteData: 0,
  remarks: '',
}

export const useCreditStore = defineStore('credit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionCreditFormData>({ ...initialFormData })

  const DENSAI_NUM = 2 // でんさいの選択数
  const HAND_NOTE_NUM = 3 // 手形の選択数
  watch(
    () => formData.value.paymentMethod,
    (newVal) => {
      // FIXME: paymentMethodが変更されたときの処理
      if (newVal === undefined) return // 追加: newValがundefinedの場合の早期リターン
      if (!newVal.includes(HAND_NOTE_NUM) && !newVal.includes(DENSAI_NUM)) {
        formData.value.siteData = 0
        formData.value.paymentRatio = 0
      }
      if (!newVal.includes(HAND_NOTE_NUM)) {
        formData.value.expectedCreditDate = ''
      }
    },
    { deep: true }
  )

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionCreditFormData) => {
    formData.value = { ...data }
  }

  // 入金情報を取得 (GET)
  const getCreditData = async (id: string): Promise<void> => {
    try {
      const apiData = await $fetch<CreditApiResponse>(`/credits/${id}`, {
        method: 'GET',
        baseURL: runtimeConfig.public.config.baseURL,
      })
      formData.value = {
        orderNumber: apiData.order_number,
        orderId: '', // FIXME: debit.tsでは order_id を使っているが、credit のレスポンスには存在しないため空文字列に設定
        customerName: apiData.supplier_name, // supplier_name を customerName にマッピング
        constructionName: apiData.order_name, // FIXME: APIレスポンスに該当なし。API修正待ち（swaggerには記載あり「order_name」）
        amountExTax: String(apiData.amount_pre_tax),
        taxRate:
          apiData.tax_category === '課税' ? `${apiData.tax_rate}%` : '非課税', // tax_category と tax_rate を組み合わせて表示
        amountIncTax: String(apiData.amount_with_tax),
        qualifiedBusinessNumber: `${apiData.qualified_business_number}`,
        invoiceNumber: String(apiData.invoice_number),
        invoiceDate: apiData.invoice_date,
        recordingDate: apiData.recording_date,
        expectedCreditDate: apiData.expected_credit_date,
        invoiceType: apiData.invoice_type,
        categoryId: apiData.category_id,
        paymentMethod: [apiData.credit_category], // FIXME: APIレスポンス配列か確認
        paymentRatio: apiData.electronic_bill_ratio,
        inspectionDate: apiData.acceptance_date, // FIXME: 適切か確認する。acceptance_date を inspectionDate にマッピング
        siteData: apiData.site_days,
        remarks: apiData.remarks,
      }
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 入金情報を登録 (POST)
  const postCreditData = async (): Promise<void> => {
    try {
      await $fetch<{}>('/credits', {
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
      const responseData = await $fetch<{}>(`/credits/${id}`, {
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
      await $fetch(`/credits/${id}`, {
        method: 'DELETE',
        baseURL: runtimeConfig.public.config.baseURL,
      })
    } catch (error) {
      return Promise.reject(error)
    }
  }

  return {
    formData,
    resetForm,
    setFormData,
    getCreditData,
    postCreditData,
    putCreditData,
    deleteCreditData,
  }
})
