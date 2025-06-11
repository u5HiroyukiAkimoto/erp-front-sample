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

  // フォームデータを初期値にリセット
  const resetForm = () => {
    formData.value = { ...initialFormData }
  }

  // フォームデータをセット (編集時などに使用)
  const setFormData = (data: TransactionDebitFormData) => {
    formData.value = { ...data }
  }

  // 出勤情報を取得 (GET)
  const getDebitData = async (id: string) => {
    const getDebit = useFetch<TransactionDebitFormData, ApiErrorResponse>(
      `/debits/${id}`,
      {
        method: 'GET',
        baseURL: runtimeConfig.public.config.baseURL,
        query: {
          include: 'siteData',
        },
      }
    )
    return await getDebit
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    const postDebit = useFetch<unknown, ApiErrorResponse>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    return await postDebit
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    const putDebit = useFetch<unknown, ApiErrorResponse>(`/debits/${id}`, {
      method: 'PUT',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    return await putDebit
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
