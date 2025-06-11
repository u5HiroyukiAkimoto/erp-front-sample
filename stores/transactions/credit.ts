import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
// import type { CreditApiResponse } from '@/components/containers/transactions/types/api' // APIレスポンスの型は未定義のためコメントアウト

// フォームデータの初期値
const initialFormData: TransactionCreditFormData = {
  orderNumber: '',
  orderId: '',
  customerName: '',
  workName: '',
  amountExTax: '',
  taxRate: '10%',
  amountIncTax: '',
  communicationNumber: '',
  invoiceNumber: '',
  invoiceDate: '',
  accountingDate: '',
  paymentDueDate: '',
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
  // const getCreditData = async (id: string): Promise<void> => {
  //   try {
  //     const apiData = await $fetch<CreditApiResponse>(`/credits/${id}`, {
  //       method: 'GET',
  //       baseURL: runtimeConfig.public.config.baseURL,
  //     })
  //     // formData.value = { ... } // APIデータに基づいてformDataを更新
  //   } catch (error) {
  //     return Promise.reject(error)
  //   }
  // }

  // 入金情報を登録 (POST)
  const postCreditData = async () => {
    try {
      // APIレスポンスの型が決まり次第、適切な型を指定する
      const responseData = await $fetch<{}>('/credits', {
        method: 'POST',
        baseURL: runtimeConfig.public.config.baseURL,
        body: formData.value,
      })
      return responseData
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
    // getCreditData, // 実装後にコメントアウト解除
    postCreditData,
    // putCreditData, // 実装後にコメントアウト解除
  }
})
