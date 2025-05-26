<script setup lang="ts">
// フォームデータの型定義
interface FormData {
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

// defineModelを使用して双方向バインディングを実装
const formData = defineModel<FormData>({
  default: () => ({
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
  }),
})

const emit = defineEmits([
  'submit',
  'cancel',
  'searchDepartment',
  'searchProject',
  'searchCustomer',
])

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid grid-cols-1 md:grid-cols-2 p-4">
      <UiFormRowTextField
        v-model="formData.departmentCode"
        label="部門コード"
        tooltip="部門コードを入力または検索"
        placeholder="例: 001"
      />

      <UiFormRowTextField
        v-model="formData.departmentName"
        label="部門名"
        tooltip="部門名を入力または検索"
        placeholder="例: 営業部"
      />
    </div>
  </form>
</template>
