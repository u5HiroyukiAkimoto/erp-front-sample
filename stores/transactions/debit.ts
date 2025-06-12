import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type { DebitApiResponse } from '@/components/containers/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionDebitFormData = {
  orderNumber: '',
  orderId: '',
  categoryName: '未成工事受入金',
  constructionName: '',
  payeeName: '',
  amountExTax: '',
  amountIncTax: '',
  taxRate: '10%',
  expectedCreditDate: '',
  paymentMethod: [],
  paymentRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionDebitFormData>({ ...initialFormData })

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
        categoryName: apiData.category_name,
        constructionName: '', // FIXME: API修正待ち
        payeeName: apiData.supplier_name,
        amountExTax: String(apiData.amount_pre_tax),
        amountIncTax: String(apiData.amount_with_tax),
        taxRate:
          apiData.tax_category === '課税' ? `${apiData.tax_rate}%` : '非課税',
        expectedCreditDate: apiData.expected_debit_date,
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
