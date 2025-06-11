import { defineStore } from 'pinia'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type {
  // ApiErrorResponse, // $fetchがエラーをスローするため、ここでは直接使用しない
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
    try {
      const apiData = await $fetch<DebitApiResponse>(`/debits/${id}`, {
        method: 'GET',
        baseURL: runtimeConfig.public.config.baseURL,
      })

      formData.value = {
        orderNumber: apiData.order_number,
        orderId: String(apiData.order_id),
        subjectName: apiData.category_name,
        constructionName: '', // FIXME: API修正待ち
        payeeName: apiData.supplier_name,
        amountExTax: String(apiData.amount_pre_tax),
        amountIncTax: String(apiData.amount_with_tax),
        taxRate: apiData.tax_rate,
        paymentDueDate: apiData.expected_debit_date,
        paymentMethod: formData.value.paymentMethod, // FIXME: API修正待ち
        paymentRatio: apiData.electronic_bill_ratio,
        siteData: apiData.site_days,
        remarks: apiData.remarks,
      }
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    try {
      const responseData = await $fetch<{}>('/debits', {
        method: 'POST',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      })
      return responseData
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    try {
      const responseData = await $fetch<{}>(`/debits/${id}`, {
        method: 'PUT',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      })
      return responseData
    } catch (error) {
      return Promise.reject(error)
    }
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
