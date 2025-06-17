import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type {
  DebitApiResponse,
  // PaymentCategory,
} from '@/stores/transactions/types/api'

// フォームデータの初期値
const initialFormData: TransactionDebitFormData = {
  orderNumber: '',
  orderId: '',
  categoryId: 1,
  constructionName: '',
  payeeName: '',
  amountExTax: '',
  amountIncTax: '',
  taxCategory: null,
  taxRate: null,
  qualifiedBusinessNumber: '',
  expectedDebitDate: '',
  billIssueDate: '',
  billDueDate: '',
  paymentMethod: [],
  billRatio: 0,
  siteData: 0,
  remarks: '',
}

export const useDebitStore = defineStore('debit', () => {
  const runtimeConfig = useRuntimeConfig()
  const formData = ref<TransactionDebitFormData>({ ...initialFormData })

  // 税率の変更を監視
  watch(
    () => formData.value.taxRate,
    (newVal) => {
      if (newVal === 'NON_TAXABLE_0') {
        formData.value.taxCategory = 'NON_TAXABLE_0'
      } else {
        formData.value.taxCategory = 'TAXABLE_11'
      }
    },
    { immediate: true }
  )
  // 適格事業者番号の変更を監視
  watch(
    () => formData.value.qualifiedBusinessNumber,
    (newVal) => {
      if (newVal) return
      formData.value.taxRate = null
    },
    { immediate: true }
  )
  // 入金方法の変更を監視
  watch(
    () => formData.value.paymentMethod,
    (newVal) => {
      if (newVal === undefined) return

      const newIncludesCash = newVal.includes(CASH_NUM)
      const newIncludesERMC = newVal.includes(ERMC_NUM)
      const newIncludesNotePayment = newVal.includes(NOTE_PAYMENT_NUM)

      // 現金のみ、または現金と何か、の場合、支払予定日をクリアしない
      // それ以外（手形のみ、でんさいのみ）はクリア
      if (
        !(newIncludesCash && newVal.length > 0) &&
        (newIncludesERMC || newIncludesNotePayment) &&
        newVal.length <= 1
      ) {
        formData.value.expectedDebitDate = ''
      }

      // 手形またはでんさいが含まれていない場合、関連フィールドをクリア
      if (!newIncludesNotePayment && !newIncludesERMC) {
        formData.value.billIssueDate = ''
        formData.value.siteData = 0
        formData.value.billDueDate = ''
        formData.value.billRatio = 0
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
  const setFormData = (data: TransactionDebitFormData) => {
    formData.value = { ...data }
  }

  // debit_category を number の配列に変換する
  const convertDebitCategoryToNumbers = (debitCategory: string): number[] => {
    const paymentMethod: number[] = []
    if (debitCategory.includes('CASH')) paymentMethod.push(CASH_NUM)
    if (debitCategory.includes('ELECTRONIC_BILL')) paymentMethod.push(ERMC_NUM)
    if (debitCategory.includes('BILL')) paymentMethod.push(NOTE_PAYMENT_NUM)
    return paymentMethod
  }

  // // debit_category を文字列に変換する
  // const convertDebitCategoryToString = (paymentMethod: number[]): PaymentCategory | '' => {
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

  // 出金情報を取得 (GET)
  const getDebitData = async (id: string): Promise<void> => {
    const apiData = await $fetch<DebitApiResponse>(`/debits/${id}`, {
      method: 'GET',
      baseURL: runtimeConfig.public.config.baseURL,
    })

    // apiData.debit_categoryをnumberの配列に変換する
    const paymentMethod = convertDebitCategoryToNumbers(apiData.debit_category)

    formData.value = {
      orderNumber: apiData.order_number || '',
      orderId: apiData.order_id,
      categoryId: apiData.category_id,
      constructionName: apiData.order_name,
      payeeName: apiData.supplier_name || '',
      amountExTax: String(apiData.amount_pre_tax),
      amountIncTax: String(apiData.amount_with_tax),
      taxCategory: apiData.tax_category || null,
      taxRate: apiData.tax_rate, // FIXME: 課税区分の箇所で対応する
      qualifiedBusinessNumber: apiData.qualified_business_number || '',
      expectedDebitDate: apiData.expected_debit_date || '',
      paymentMethod,
      billIssueDate: '', // FIXME: API修正待ち
      billDueDate: '', // FIXME: API修正待ち
      billRatio: apiData.electronic_bill_ratio || 0,
      siteData: apiData.site_days,
      remarks: apiData.remarks || '',
    }
  }

  // 出金情報を登録 (POST)
  const postDebitData = async () => {
    // FIXME: 税率は非課税の場合空文字に設定する
    const responseData = await $fetch<{}>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })
    return responseData
  }

  // 出金情報を更新 (PUT)
  const putDebitData = async (id: string) => {
    const responseData = await $fetch<{}>(`/debits/${id}`, {
      method: 'PUT',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })
    return responseData
  }

  // 出金情報を削除 (DELETE)
  const deleteDebitData = async (id: string): Promise<void> => {
    await $fetch(`/debits/${id}`, {
      method: 'DELETE',
      baseURL: runtimeConfig.public.config.baseURL,
    })
  }

  return {
    formData,
    updateConstructionName,
    resetForm,
    setFormData,
    getDebitData,
    postDebitData,
    putDebitData,
    deleteDebitData,
  }
})
