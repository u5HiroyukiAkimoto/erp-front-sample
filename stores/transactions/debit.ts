import { defineStore } from 'pinia'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'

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
  const isSubmitting = ref(false)

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionDebitFormData) => {
    formData.value = { ...data }
  }

  // 出金情報を登録 (POST)
  const postDebitData = () => {
    isSubmitting.value = true
    const fetchPromise = useFetch<unknown, ApiErrorResponse>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    return fetchPromise
      .then(({ data, error }) => {
        if (error.value) {
          throw error.value // エラーオブジェクトをそのまま投げる
        }
        resetForm() // 成功したらフォームをリセット
        return data.value // 成功時はデータを返す
      })
      .finally(() => {
        isSubmitting.value = false
      })
  }

  // 出金情報を更新 (PUT)
  const putDebitData = (id: string) => {
    isSubmitting.value = true
    const fetchPromise = useFetch<unknown, ApiErrorResponse>(`/debits/${id}`, {
      method: 'PUT',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    return fetchPromise
      .then(({ data, error }) => {
        if (error.value) {
          throw error.value // エラーオブジェクトをそのまま投げる
        }
        return data.value // 成功時はデータを返す
      })
      .finally(() => {
        isSubmitting.value = false
      })
  }

  return {
    formData,
    isSubmitting,
    resetForm,
    setFormData,
    postDebitData,
    putDebitData,
  }
})
