import { defineStore } from 'pinia'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type {
  ApiErrorResponse,
  DebitApiResponse,
} from '@/components/containers/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionDebitFormData = {
  orderNumber: '',
  orderId: '',
  subjectName: '未成工事受入金',
  constructionName: '',
  payeeName: '',
  amountExTax: '',
  amountIncTax: '',
  taxRate: '10%',
  paymentDueDate: '',
  paymentMethod: [],
  paymentRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const runtimeConfig = useRuntimeConfig()

  const formData = ref<TransactionDebitFormData>({ ...initialFormData })

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionDebitFormData) => {
    formData.value = { ...data }
  }

  // 出金情報を取得 (GET)
  const getDebitData = async (id: string): Promise<void> => {
    const { data: apiResponseRef, error } = await useFetch<
      DebitApiResponse,
      ApiErrorResponse
    >(`/debits/${id}`, {
      method: 'GET',
      baseURL: runtimeConfig.public.config.baseURL,
    })

    if (error.value) {
      console.error(error.value)
      resetForm() // エラー時はフォームをリセット
      return Promise.reject(error.value)
    }

    const apiData = apiResponseRef.value
    if (!apiData) {
      resetForm()
      return Promise.reject(new Error('データが取得できませんでした'))
    }

    // APIレスポンスからフォームデータへ変換してformData stateを更新
    formData.value = {
      orderNumber: apiData.order_number,
      orderId: String(apiData.order_id),
      subjectName: apiData.category_name,
      constructionName: '', // FIXME: APIレスポンス待ち（工事名）
      payeeName: apiData.supplier_name,
      amountExTax: String(apiData.amount_pre_tax),
      amountIncTax: String(apiData.amount_with_tax),
      taxRate: apiData.tax_rate,
      paymentDueDate: apiData.expected_debit_date,
      paymentMethod: initialFormData.paymentMethod, // FIXME: APIレスポンス待ち（支払方法）
      paymentRatio: apiData.electronic_bill_ratio,
      siteData: apiData.site_days,
      remarks: apiData.remarks,
    }
    return Promise.resolve()
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    const { error } = await useFetch<unknown, ApiErrorResponse>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    if (error.value) {
      console.error(error.value)
      return Promise.reject(error.value)
    }

    return Promise.resolve()
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    const { error } = await useFetch<unknown, ApiErrorResponse>(
      `/debits/${id}`,
      {
        method: 'PUT',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      }
    )

    if (error.value) {
      return Promise.reject(error.value)
    }

    return Promise.resolve()
  }

  return {
    formData,
    resetForm,
    setFormData,
    getDebitData,
    postDebitData,
    putDebitData,
  }
})
