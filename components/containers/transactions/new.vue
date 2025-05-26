<script setup lang="ts">
// トランザクションデータの型定義
interface TransactionFormData {
  // 部門情報
  departmentCode: string
  departmentName: string
  // プロジェクト情報
  projectCode: string
  projectName: string
  // 注文情報
  orderNumber: string
  siteId: string
  orderId: string
  // 顧客情報
  customerCode: string
  customerName: string
  workName: string
  // 金額情報
  amountExTax: string // 請求金額（税別）
  taxRate: '10%' | '8%' | '非課税'
  amountIncTax: string // 請求金額（税込）
  // 請求情報
  communicationNumber: string // 適格事業者番号
  invoiceNumber: string // 請求書番号
  invoiceDate: string // 請求日
  accountingDate: string // 計上日
  paymentDueDate: string // 入金予定日
  // 分類情報
  invoiceType: '着手金' | '中間金' | '完成'
  accountSubject: '未成工事受入金' | '完成工事高'
  paymentMethod: '現金振込' | 'でんさい' | '手形' | 'サイト'
  accountCode: string
  // その他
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
  paymentMethod: '現金振込',
  accountCode: '',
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
    'amountExTax',
    'invoiceNumber',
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
  <UiTransactionsNewForm v-model="formData" @submit="handleSubmit" />
</template>
