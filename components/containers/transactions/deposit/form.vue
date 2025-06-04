<script setup lang="ts">
import type { TransactionDepositFormData } from '@/components/containers/transactions/types'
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
const formData = ref<TransactionDepositFormData>({
  orderNumber: '123231',
  siteId: 'site456',
  orderId: 'order123',
  customerName: '株式会社サンプル',
  workName: 'サンプル工事',
  amountExTax: '1000000',
  taxRate: '10%',
  amountIncTax: '1100000',
  communicationNumber: '1234567890',
  invoiceNumber: 'INV-2023-001',
  invoiceDate: '2023-10-01',
  accountingDate: '2023-10-31',
  paymentDueDate: '2023-11-30',
  invoiceType: '着手金',
  subjectName: '未成工事受入金',
  paymentMethod: ['現金振込'],
  paymentRatio: 10,
  inspectionDate: '2023-10-15',
  siteData: 20,
  SBRelatedWork: false,
  remarks: '特記事項など',
})

watch(
  () => formData.value.paymentMethod,
  (newVal) => {
    if (!newVal.includes('手形') && !newVal.includes('でんさい')) {
      formData.value.siteData = 0
      formData.value.paymentRatio = 0
    }
  }
)

// 必須項目の検証
const REQUIRED_FIELDS = [
  'orderNumber',
  'orderId',
  'customerName',
  'workName',
  'amountExTax',
  'taxRate',
  'amountIncTax',
  'communicationNumber',
  'invoiceNumber',
  'invoiceDate',
  'accountingDate',
  'paymentDueDate',
  'invoiceType',
  'subjectName',
  'paymentMethod',
  'paymentRatio',
  'inspectionDate',
  'siteData',
  'SBRelatedWork',
] as const

const FIELD_LABELS: Record<string, string> = {
  orderNumber: '注文書番号',
  siteId: 'サイトID',
  orderId: 'オーダーID/物件ID',
  customerName: '顧客名',
  workName: '工事名',
  amountExTax: '請求金額（税別）',
  taxRate: '税率',
  amountIncTax: '請求金額（税込）',
  communicationNumber: '適格事業者番号',
  invoiceNumber: '請求書番号',
  invoiceDate: '請求日',
  accountingDate: '計上日',
  paymentDueDate: '入金予定日',
  invoiceType: '請求の種別',
  subjectName: '科目名',
  paymentMethod: '入金方法',
  paymentRatio: '支払比率',
  paymentDate: '支払期日',
  siteData: 'サイト日',
  SBRelatedWork: 'SB関連工事',
}

// FIXME: コードが長くなりすぎているので、バリデーションロジックを別のファイルに分割することを検討
const validateForm = () => {
  const errors: string[] = []
  for (const field of REQUIRED_FIELDS) {
    // 'siteData' と 'paymentRatio' は条件付き必須項目のため、ここではチェックしない
    if (field === 'siteData' || field === 'paymentRatio') {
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
  return errors
}

const isSubmitting = ref(false)
// フォーム送信ハンドラー
const onSubmit = async () => {
  const errors = validateForm()
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  try {
    isSubmitting.value = true

    // APIへの送信処理
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 仮の遅延

    // 送信成功後の処理
    showSuccess('入金情報を登録しました')

    // 一覧画面に戻る
    setTimeout(() => {
      navigateTo('/transactions')
    }, 1000) // スナックバーの表示を少し待ってから遷移
  } catch (error) {
    console.error('登録エラー:', error)
    showError('登録に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  // キャンセル時の処理
  navigateTo('/transactions')
}
const route = useRoute()
const onClickToEditPage = () => {
  // 編集ページへ遷移
  navigateTo(`/transactions/deposit/${route.params.id}/edit`)
}
const onClickDelete = () => {
  // 削除処理の実装
  showError('削除機能はまだ実装されていません')
}
</script>

<template>
  <UiTransactionsDepositForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
