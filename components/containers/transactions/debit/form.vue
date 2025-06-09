<script setup lang="ts">
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// フォームデータの初期値
const formData = ref<TransactionDebitFormData>({
  orderNumber: '123231',
  orderId: 'order123',
  subjectName: '未成工事受入金',
  constructionName: '〇〇工事',
  payeeName: '株式会社サンプル',
  amountExTax: '1000000',
  amountIncTax: '1100000',
  taxRate: '10%',
  paymentDueDate: '2023-11-30',
  paymentMethod: ['現金振込'],
  paymentRatio: 10,
  siteData: 20,
  remarks: '特記事項など',
})

watch(
  () => formData.value.paymentMethod,
  (newVal) => {
    if (!newVal.includes('手形') && !newVal.includes('でんさい')) {
      formData.value.siteData = 0
      formData.value.paymentRatio = 0
    }
    if (!newVal.includes('手形')) {
      formData.value.paymentDueDate = ''
    }
  }
)

// 必須項目の検証
const REQUIRED_FIELDS = [
  'orderNumber',
  'orderId',
  'payeeName',
  'subjectName',
  'amountExTax',
  'amountIncTax',
  'taxRate',
  'paymentDueDate',
  'paymentMethod',
  'paymentRatio',
  'siteData',
] as const

const FIELD_LABELS: Record<string, string> = {
  orderNumber: '注文番号',
  orderId: 'オーダーID',
  subjectName: '科目名',
  payeeName: '受取人名',
  amountExTax: '支払金額（税別）',
  amountIncTax: '支払金額（税込）',
  taxRate: '税率',
  paymentDueDate: '支払期日',
  paymentMethod: '支払方法',
  paymentRatio: '支払比率',
  siteData: 'サイトデータ',
  remarks: '備考',
}

// FIXME: コードが長くなりすぎているので、バリデーションロジックを別のファイルに分割することを検討
const validateForm = () => {
  const errors: string[] = []
  for (const field of REQUIRED_FIELDS) {
    // 'siteData' と 'paymentRatio' と 'paymentDueDate' は特定の条件下でのみ必須
    if (
      field === 'siteData' ||
      field === 'paymentRatio' ||
      field === 'paymentDueDate'
    ) {
      continue
    }
    const value = formData.value[field]
    if (
      value === '' ||
      value === null ||
      (Array.isArray(value) && value.length === 0)
    ) {
      errors.push(FIELD_LABELS[field] || field)
    }
  }

  // paymentMethodで’でんさい’や’手形’が選択されている場合の追加バリデーション
  if (
    formData.value.paymentMethod.includes('でんさい') ||
    formData.value.paymentMethod.includes('手形')
  ) {
    if (formData.value.siteData === null || formData.value.siteData === 0) {
      errors.push(FIELD_LABELS.siteData || 'siteData')
    }
    if (
      formData.value.paymentRatio === null ||
      formData.value.paymentRatio === 0
    ) {
      errors.push(FIELD_LABELS.paymentRatio || 'paymentRatio')
    }
  }
  // 手形が選択されている場合、支払期日も必須
  if (formData.value.paymentMethod.includes('手形')) {
    if (!formData.value.paymentDueDate) {
      errors.push(FIELD_LABELS.paymentDueDate || 'paymentDueDate')
    }
  }

  return errors
}

const isSubmitting = ref(false)
type DebitRecord = {}
const postDebitData = async () => {
  try {
    isSubmitting.value = true

    // APIへの送信処理
    const runtimeConfig = useRuntimeConfig()
    const { error } = await useFetch<DebitRecord, ApiErrorResponse>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    if (error.value) {
      // エラー時
      throw new Error(
        `${error.value.message} (エラーコード: ${error.value.meta})`
      )
    }
    showSuccess('出金情報を登録しました')
    navigateTo('/transactions')
  } catch (error) {
    console.error(error)
    showError('登録に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}

const onSubmit = async () => {
  const errors = validateForm()
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  await postDebitData()
}

const onClickCancel = () => {
  // キャンセル時の処理
  navigateTo('/transactions')
}
const route = useRoute()
const onClickToEditPage = () => {
  // 編集ページへ遷移
  navigateTo(`/transactions/debit/${route.params.id}/edit`)
}
const onClickDelete = () => {
  // 削除処理の実装
  showError('削除機能はまだ実装されていません')
}
</script>

<template>
  <UiTransactionsDebitForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
