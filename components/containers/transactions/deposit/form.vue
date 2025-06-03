<script setup lang="ts">
import type { TransactionDepositFormData } from '@/components/containers/transactions/types'
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// 詳細ページかどうかチェックする
const route = useRoute()
const isEditable = route.name !== 'transactions-deposit-id-show'

// フォームデータの初期値
const formData = ref<TransactionDepositFormData>({
  departmentCode: '',
  departmentName: '',
  projectCode: '',
  projectName: '',
  orderNumber: '',
  siteId: '',
  orderId: '',
  customerCode: '',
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
  paymentDate: '',
  siteData: 0,
  SBRelatedWork: false,
  remarks: '',
})

// 必須項目の検証
const REQUIRED_FIELDS = [
  'departmentCode',
  'departmentName',
  'projectCode',
  'projectName',
  'orderNumber',
  'orderId',
  'customerCode',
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
  'paymentDate',
  'siteData',
  'SBRelatedWork',
] as const

const FIELD_LABELS: Record<string, string> = {
  departmentCode: '部門コード',
  departmentName: '部門名',
  projectCode: 'プロジェクトコード',
  projectName: 'プロジェクト名',
  orderNumber: '注文書番号',
  siteId: 'サイトID',
  orderId: 'オーダーID/物件ID',
  customerCode: '顧客コード',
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

const validateForm = () => {
  const errors: string[] = []
  for (const field of REQUIRED_FIELDS) {
    const value = formData.value[field]
    if (
      value === '' ||
      value === null ||
      (Array.isArray(value) && value.length === 0)
    ) {
      errors.push(FIELD_LABELS[field] || field)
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
</script>

<template>
  <UiTransactionsDepositForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
