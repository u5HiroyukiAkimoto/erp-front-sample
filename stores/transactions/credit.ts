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
  accountingDate: '',
  expectedCreditDate: '',
  invoiceType: '着手金',
  subjectName: '未成工事受入金',
  paymentMethod: [],
  paymentRatio: 0,
  inspectionDate: '',
  siteData: 0,
  remarks: '',
}

export const useCreditStore = defineStore('credit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionCreditFormData>({ ...initialFormData })

  // watch(
  //   () => formData.value.paymentMethod,
  //   (newVal) => {
  //     // paymentMethodが変更されたときの処理 (必要に応じて実装)
  //   },
  //   { deep: true }
  // )

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionCreditFormData) => {
    formData.value = { ...data }
  }

  // 入金情報を取得 (GET) - APIレスポンスの型が決まり次第実装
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
        taxRate: apiData.tax_rate,
        amountIncTax: String(apiData.amount_with_tax),
        qualifiedBusinessNumber: `${apiData.qualified_business_number}`,
        invoiceNumber: String(apiData.invoice_number),
        invoiceDate: apiData.invoice_date,
        accountingDate: apiData.recording_date, // FIXME: 適切か確認する。 recording_date を accountingDate にマッピング
        expectedCreditDate: apiData.expected_credit_date,
        invoiceType: apiData.invoice_type, // 型アサーションを追加
        subjectName: apiData.category_name, // 型アサーションを追加
        paymentMethod: [], // APIレスポンスに該当なし。API修正待ちか、別途取得ロジックが必要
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

  // 入金情報を更新 (PUT) - APIレスポンスの型が決まり次第実装
  // const putCreditData = async (id: string) => {
  //   try {
  //     const responseData = await $fetch<{ }>(`/credits/${id}`, {
  //       method: 'PUT',
  //       baseURL: runtimeConfig.public.config.baseURL,
  //       body: formData.value,
  //     })
  //     return responseData
  //   } catch (error) {
  //     return Promise.reject(error)
  //   }
  // }

  return {
    formData,
    resetForm,
    setFormData,
    getCreditData,
    postCreditData,
    // putCreditData, // 実装後にコメントアウト解除
  }
})
