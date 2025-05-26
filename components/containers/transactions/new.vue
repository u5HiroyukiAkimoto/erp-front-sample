<script setup lang="ts">
// トランザクションデータの型定義
interface TransactionFormData {
  departmentCode: string
  departmentName: string
  projectCode: string
  projectName: string
  orderNumber: string
  siteId: string
  orderId: string
  customerCode: string
  customerName: string
  workName: string
  invoiceAmount: string
  taxRate: '10%' | '8%' | '非課税'
  communicationNumber: string
  invoiceDate: string
  accountingDate: string
  paymentDueDate: string
  invoiceType: '着手金' | '中間金' | '完成'
  subject: '未成工事受入金' | '完成工事高'
  paymentMethod: '現金振込' | 'でんさい' | '手形' | 'サイト'
  siteValue: string
  siteDays: string
  remarks: string
}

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
  invoiceAmount: '',
  taxRate: '10%',
  communicationNumber: '',
  invoiceDate: '',
  accountingDate: '',
  paymentDueDate: '',
  invoiceType: '着手金',
  subject: '未成工事受入金',
  paymentMethod: '現金振込',
  siteValue: '',
  siteDays: '',
  remarks: '',
})

// 必須項目の検証
const validateForm = (): boolean => {
  const requiredFields: (keyof TransactionFormData)[] = [
    'departmentCode',
    'projectCode',
    'projectName',
    'orderNumber',
    'orderId',
    'customerCode',
    'customerName',
    'workName',
    'invoiceAmount',
    'invoiceDate',
    'accountingDate',
    'paymentDueDate',
  ]

  let isValid = true

  // 必須項目チェック
  requiredFields.forEach((field) => {
    if (!formData.value[field] || formData.value[field].trim() === '') {
      isValid = false
      alert(`${field} は必須項目です`)
    }
  })

  return isValid
}

const isSubmitting = ref(false)
// フォーム送信ハンドラー
const handleSubmit = async () => {
  if (!validateForm()) {
    alert('必須項目を入力してください')
    return
  }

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
  <UiTransactionsNewForm :form-data="formData" @submit="handleSubmit" />
</template>
