<script setup lang="ts">
import type { TransactionFormData } from '@/components/containers/transactions/types'

// フォームデータの初期値
const formData = ref<TransactionFormData>({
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
  accountSubject: '未成工事受入金',
  paymentMethod: [],
  siteData: '',
  accountCode: '',
  remarks: '',
})

// 必須項目の検証
// const validateForm = (): boolean => {
//   const requiredFields: (keyof TransactionFormData)[] = [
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
const handleSubmit = async () => {
  // if (!validateForm()) {
  // alert('必須項目を入力してください')
  // return
  // }

  try {
    isSubmitting.value = true

    // APIへの送信処理
    await new Promise((resolve) => setTimeout(resolve, 1000)) // 仮の遅延

    // 送信成功後の処理
    alert('入金情報を登録しました')

    // 一覧画面に戻る
    navigateTo('/transactions')
  } catch (error) {
    console.error('登録エラー:', error)
    alert('登録に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <!-- プレゼンテーションコンポーネント -->
  <UiTransactionsNewForm v-model="formData" @submit="handleSubmit" />
</template>
