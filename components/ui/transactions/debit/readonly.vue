<script setup lang="ts">
import dayjs from 'dayjs'
import { initialDebitFormData } from '@/stores/transactions/debit'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import {
  SITE_OPTIONS,
  DEBIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const formData = defineModel<TransactionDebitFormData>({
  default: initialDebitFormData,
})

const emit = defineEmits(['delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}

const subjectLabel = computed(() => {
  const selectedSubject = DEBIT_CATEGORY_OPTIONS.find(
    (option) => option.value === formData.value.categoryId
  )
  return selectedSubject ? selectedSubject.label : '-'
})

const taxRateLabel = computed(() => {
  const selectedTaxRate = TAX_RATE_OPTIONS.find(
    (option) => option.value === formData.value.taxRate
  )
  return selectedTaxRate ? selectedTaxRate.label : '-'
})

const paymentMethodLabels = computed(() => {
  return formData.value.paymentMethod
    .map((value) => {
      const selectedMethod = PAYMENT_METHOD_OPTIONS.find(
        (option) => option.value === value
      )
      return selectedMethod ? selectedMethod.label : '-'
    })
    .filter((label) => label)
    .join(', ')
})

const siteLabel = computed(() => {
  const selectedSite = SITE_OPTIONS.find(
    (option) => option.value === formData.value.siteData
  )
  return selectedSite ? selectedSite.label : '-'
})

const formatInvoiceIssueDate = computed(() => {
  return formData.value.invoiceIssueDate
    ? dayjs(formData.value.invoiceIssueDate).format('YYYY/MM/DD')
    : '-'
})

const formatRecordingDate = computed(() => {
  return formData.value.recordingDate
    ? dayjs(formData.value.recordingDate).format('YYYY/MM/DD')
    : '-'
})

const formatExpectedDebitDate = computed(() => {
  return formData.value.expectedDebitDate
    ? dayjs(formData.value.expectedDebitDate).format('YYYY/MM/DD')
    : '-'
})

const formatBillIssueDate = computed(() => {
  return formData.value.billIssueDate
    ? dayjs(formData.value.billIssueDate).format('YYYY/MM/DD')
    : '-'
})

const formatBillDueDate = computed(() => {
  return formData.value.billDueDate
    ? dayjs(formData.value.billDueDate).format('YYYY/MM/DD')
    : '-'
})

const billRatioLabel = computed(() => {
  if (!formData.value.billRatio) return '-'
  return formData.value.billRatio
})

const formatDebitDate = computed(() => {
  return formData.value.debitDate
    ? dayjs(formData.value.debitDate).format('YYYY/MM/DD')
    : '-'
})

const formatAmount = (amount: number | null) => {
  return amount ? amount.toLocaleString() : '-'
}
</script>

<template>
  <!-- 基本情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-clipboard-text" size="20" color="primaryDark" />
      基本情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay v-model="formData.orderNumber" label="注文書番号" />

      <UiFormRowDisplay v-model="formData.orderCode" label="オーダーID" />

      <UiFormRowDisplay v-model="formData.constructionName" label="工事名" />

      <UiFormRowDisplay v-model="formData.supplierName" label="支払先" />
    </div>
  </div>

  <!-- 金額情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-currency-jpy" size="20" color="primaryDark" />
      金額情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        :model-value="formData.qualifiedBusinessNumber"
        label="適格事業者番号"
      />

      <UiFormRowDisplay :model-value="taxRateLabel" label="税率" />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.amountWithTax)"
        label="支払金額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.amountPreTax)"
        label="支払金額（税別）"
        append-text="円"
      />
    </div>
  </div>

  <!-- 請求情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-file-document" size="20" color="primaryDark" />
      請求情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay :model-value="subjectLabel" label="科目名" />

      <UiFormRowDisplay
        :model-value="formData.invoiceNumber"
        label="請求書番号"
      />

      <UiFormRowDisplay :model-value="formatInvoiceIssueDate" label="請求日" />

      <UiFormRowDisplay :model-value="formatRecordingDate" label="計上日" />
    </div>
  </div>

  <!-- 支払方法・期日 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-credit-card" size="20" color="primaryDark" />
      支払方法・期日情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay :model-value="paymentMethodLabels" label="支払方法" />

      <UiFormRowDisplay
        :model-value="formatExpectedDebitDate"
        label="支払予定日"
      />

      <UiFormRowDisplay :model-value="formatDebitDate" label="支払日" />
    </div>
  </div>

  <!-- でんさい/手形詳細（該当する場合のみ表示） -->
  <div v-if="formData.billIssueDate || formData.billDueDate" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-file-document-outline" size="20" color="primaryDark" />
      でんさい/手形詳細
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay :model-value="formatBillIssueDate" label="発生日" />

      <UiFormRowDisplay :model-value="siteLabel" label="サイト" />

      <UiFormRowDisplay :model-value="formatBillDueDate" label="支払期日" />

      <UiFormRowDisplay v-model="billRatioLabel" label="比率" append-text="%" />
    </div>
  </div>

  <!-- 備考 -->
  <div v-if="formData.remarks" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-comment-text" size="20" color="primaryDark" />
      備考
    </h3>
    <div class="bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        v-model="formData.remarks"
        label="備考"
        :cols="6"
        class="w-full"
      />
    </div>
  </div>

  <!-- 操作ボタン -->
  <div class="flex gap-10 my-10 justify-center p-6">
    <v-btn color="error" size="large" @click="emit('delete')">
      <span class="text-white font-bold px-4">削除</span>
    </v-btn>
    <v-btn color="primaryDark" size="large" @click="onClickToEditPage">
      <span class="font-bold px-4">編集</span>
    </v-btn>
  </div>
</template>
