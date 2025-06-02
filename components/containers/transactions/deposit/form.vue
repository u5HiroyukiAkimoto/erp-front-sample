<script setup lang="ts">
import type { TransactionDepositFormData } from '@/components/containers/transactions/types'
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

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
// const validateForm = (): boolean => {
//   const requiredFields: (keyof TransactionDepositFormData)[] = [
//     'departmentCode',
//     'projectCode',
//     'projectName',
//     'orderNumber',
//     'orderId',
//     'customerCode',
//     'customerName',
//     'workName',
//     'amountExTax',
//     'invoiceNumber',
//     'invoiceDate',
//     'accountingDate',
//     'paymentDueDate',
//   ]

//   let isValid = true

//   // 必須項目チェック

//   return isValid
// }

const isSubmitting = ref(false)
// フォーム送信ハンドラー
const onSubmit = async () => {
  // if (!validateForm()) {
  // alert('必須項目を入力してください')
  // return
  // }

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
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
