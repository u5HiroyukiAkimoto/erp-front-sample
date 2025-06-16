import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type { DebitApiResponse } from '@/stores/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionDebitFormData = {
  orderNumber: '',
  orderId: '',
  categoryId: 1,
  constructionName: '',
  payeeName: '',
  amountExTax: '',
  amountIncTax: '',
  taxRate: '10%',
  expectedDebitDate: '',
  occurrenceDate: '',
  paymentDueDate: '',
  paymentMethod: [],
  paymentRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionDebitFormData>({ ...initialFormData })

  const CASH_NUM = 1 // 現金の選択数
  const DENSAI_NUM = 2 // でんさいの選択数
  const HAND_NOTE_NUM = 3 // 手形の選択数
  watch(
    () => formData.value.paymentMethod,
    (newVal) => {
      // FIXME: paymentMethodが変更されたときの処理
      if (newVal === undefined) return // 追加: newValがundefinedの場合の早期リターン

      const newIncludesCash = newVal.includes(CASH_NUM)
      const newIncludesDENSAI = newVal.includes(DENSAI_NUM)
      const newIncludesHandNote = newVal.includes(HAND_NOTE_NUM)

      // 現金のみ、または現金と何か、の場合、支払予定日をクリアしない
      // それ以外（手形のみ、でんさいのみ）はクリア
      if (
        !(newIncludesCash && newVal.length > 0) &&
        (newIncludesDENSAI || newIncludesHandNote) &&
        newVal.length <= 1
      ) {
        formData.value.expectedDebitDate = ''
      }

      // 手形またはでんさいが含まれていない場合、関連フィールドをクリア
      if (!newIncludesHandNote && !newIncludesDENSAI) {
        formData.value.occurrenceDate = ''
        formData.value.siteData = 0
        formData.value.paymentDueDate = ''
        formData.value.paymentRatio = 0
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
        orderNumber: apiData.order_number || '',
        orderId: String(apiData.order_id),
        categoryId: apiData.category_id,
        constructionName: '', // FIXME: API修正待ち
        payeeName: apiData.supplier_name || '',
        amountExTax: String(apiData.amount_pre_tax),
        amountIncTax: String(apiData.amount_with_tax),
        taxRate:
          apiData.tax_category === '課税' ? `${apiData.tax_rate}%` : '非課税',
        expectedDebitDate: apiData.expected_debit_date || '',
        paymentMethod: [apiData.debit_category], // FIXME: APIレスポンス配列か確認
        occurrenceDate: '', // FIXME: API修正待ち
        paymentDueDate: '', // FIXME: API修正待ち
        paymentRatio: apiData.electronic_bill_ratio || 0,
        siteData: apiData.site_days,
        remarks: apiData.remarks || '',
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

  // 出金情報を削除 (DELETE)
  const deleteDebitData = async (id: string): Promise<void> => {
    try {
      await $fetch(`/debits/${id}`, {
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
    getDebitData,
    postDebitData,
    putDebitData,
    deleteDebitData,
  }
})
