<script setup lang="ts">
import dayjs from 'dayjs'
import { initialCreditFormData } from '@/stores/transactions/credit'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import {
  SITE_OPTIONS,
  CREDIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const formData = defineModel<TransactionCreditFormData>({
  default: initialCreditFormData,
})

const emit = defineEmits(['delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}

const subjectLabel = computed(() => {
  const selectedSubject = CREDIT_CATEGORY_OPTIONS.find(
    (option) => option.value === formData.value.categoryId
  )
  return selectedSubject ? selectedSubject.label : ''
})

const taxRateLabel = computed(() => {
  const selectedTaxRate = TAX_RATE_OPTIONS.find(
    (option) => option.value === formData.value.taxRate
  )
  return selectedTaxRate ? selectedTaxRate.label : ''
})

const invoiceLabel = computed(() => {
  const selectedInvoiceType = INVOICE_TYPE_OPTIONS.find(
    (option) => option.value === formData.value.invoiceType
  )
  return selectedInvoiceType ? selectedInvoiceType.label : '-'
})

const paymentMethodLabels = computed(() => {
  if (!formData.value.paymentMethod) return ''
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

const formatInvoiceDate = computed(() => {
  if (formData.value.invoiceDate === '-') return '-'
  return formData.value.invoiceDate
    ? dayjs(formData.value.invoiceDate).format('YYYY/MM/DD')
    : ''
})

const formatRecordingDate = computed(() => {
  if (formData.value.recordingDate === '-') return '-'
  return formData.value.recordingDate
    ? dayjs(formData.value.recordingDate).format('YYYY/MM/DD')
    : ''
})

const formatExpectedCreditDate = computed(() => {
  if (formData.value.expectedCreditDate === '-') return '-'
  return formData.value.expectedCreditDate
    ? dayjs(formData.value.expectedCreditDate).format('YYYY/MM/DD')
    : ''
})

const formatAcceptanceDate = computed(() => {
  if (formData.value.acceptanceDate === '-') return '-'
  return formData.value.acceptanceDate
    ? dayjs(formData.value.acceptanceDate).format('YYYY/MM/DD')
    : ''
})

const formatBillIssueDate = computed(() => {
  if (formData.value.billIssueDate === '-') return '-'
  return formData.value.billIssueDate
    ? dayjs(formData.value.billIssueDate).format('YYYY/MM/DD')
    : ''
})

const formatCreditDate = computed(() => {
  if (formData.value.creditDate === '-') return '-'
  return formData.value.creditDate
    ? dayjs(formData.value.creditDate).format('YYYY/MM/DD')
    : ''
})

const formatBillDueDate = computed(() => {
  if (formData.value.billDueDate === '-') return '-'
  return formData.value.billDueDate
    ? dayjs(formData.value.billDueDate).format('YYYY/MM/DD')
    : ''
})

const billRatioLabel = computed(() => {
  if (!formData.value.billRatio) return '-'
  return `${formData.value.billRatio}%`
})

const formatCashCreditConfirmationDate = computed(() => {
  if (formData.value.cashCreditConfirmationDate === '-') return '-'
  return formData.value.cashCreditConfirmationDate
    ? dayjs(formData.value.cashCreditConfirmationDate).format('YYYY/MM/DD')
    : ''
})

const formatBillCreditConfirmationDate = computed(() => {
  if (formData.value.billCreditConfirmationDate === '-') return '-'
  return formData.value.billCreditConfirmationDate
    ? dayjs(formData.value.billCreditConfirmationDate).format('YYYY/MM/DD')
    : ''
})

const formatAmount = (amount: number | null) => {
  return amount ? amount.toLocaleString() : '-'
}
</script>

<template>
  <!-- 基本情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2"
    >
      📋 基本情報
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        v-model="formData.orderNumber"
        label="注文書番号"
        tooltip="受注書番号を入力"
        class="border-b lg:border-r lg:border-l border-t"
      />

      <UiFormRowDisplay
        v-model="formData.orderCode"
        label="オーダーID/物件ID"
        tooltip="オーダー名を選択または入力"
        class="border-b lg:border-r lg:border-t"
      />

      <UiFormRowDisplay
        v-model="formData.supplierName"
        label="顧客名"
        tooltip="顧客名を入力または検索"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        v-model="formData.constructionName"
        label="工事名"
        tooltip="工事名を入力"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formData.branchCode"
        label="枝番号"
        tooltip="枝番号を入力"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        v-model="formData.qualifiedBusinessNumber"
        label="適格事業者番号"
        tooltip="適格事業者番号を入力"
        class="border-b lg:border-r lg:border-l"
      />
    </div>
  </div>

  <!-- 請求情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-green-500 pb-2"
    >
      📊 請求情報
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="invoiceLabel"
        label="請求の種別"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        :model-value="subjectLabel"
        label="科目名"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formData.invoiceNumber"
        label="請求書番号"
        tooltip="請求書番号を入力"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formatInvoiceDate"
        label="請求日"
        tooltip="請求日を入力"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        :model-value="formatRecordingDate"
        label="計上日"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formatAcceptanceDate"
        label="検収日"
        class="border-b lg:border-r lg:border-l"
      />
    </div>
  </div>

  <!-- 金額情報 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-purple-500 pb-2"
    >
      💰 金額情報
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="taxRateLabel"
        label="税率"
        tooltip="税率を選択"
        class="border-b lg:border-r"
      />

      <div class="border-b lg:border-r lg:border-l" />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.amountWithTax)"
        label="請求金額（税込）"
        tooltip="請求金額（税込）を入力"
        class="border-b lg:border-r"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.amountPreTax)"
        label="請求金額（税別）"
        tooltip="請求金額（税別）を入力"
        class="border-b lg:border-r lg:border-l"
        append-text="円"
      />
    </div>
  </div>

  <!-- 中間金情報（中間金の場合のみ表示） -->
  <div v-if="formData.invoiceType === 'INTERIM'" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-orange-500 pb-2"
    >
      🏗️ 中間金内訳
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-orange-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="formatAmount(formData.interimWipReceivedWithTax)"
        label="未成受入相当額（税込）"
        tooltip="中間金内 未成受入相当額（税込）"
        class="border-b lg:border-r"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.interimCompletedWorkWithTax)"
        label="完成出来高相当額（税込）"
        tooltip="中間金内 完成出来高相当額（税込）"
        class="border-b lg:border-r lg:border-l"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.interimWipReceivedPreTax)"
        label="未成受入相当額（税別）"
        tooltip="中間金内 未成受入相当額（税別）"
        class="border-b lg:border-r"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.interimCompletedWorkPreTax)"
        label="完成出来高相当額（税別）"
        tooltip="中間金内 完成出来高相当額（税別）"
        class="border-b lg:border-r lg:border-l"
        append-text="円"
      />
    </div>
  </div>

  <!-- 入金方法・期日 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2"
    >
      💳 入金方法・期日情報
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-blue-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="paymentMethodLabels"
        label="入金方法"
        class="border-b lg:border-r lg:border-l lg:col-span-2"
      />

      <UiFormRowDisplay
        v-model="formatExpectedCreditDate"
        label="入金予定日"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formatCreditDate"
        label="入金日"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        v-model="formatCashCreditConfirmationDate"
        label="現金入金確認日"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="formatBillCreditConfirmationDate"
        label="でんさい/手形入金確認日"
        class="border-b lg:border-r lg:border-l"
      />
    </div>
  </div>

  <!-- 分割入金情報（分割金額が設定されている場合のみ表示） -->
  <div
    v-if="formData.cashAmountWithTax || formData.billAmountWithTax"
    class="mb-8"
  >
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-teal-500 pb-2"
    >
      💵 分割入金内訳
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-teal-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="formatAmount(formData.cashAmountWithTax)"
        label="現金振込額（税込）"
        class="border-b lg:border-r"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.billAmountWithTax)"
        label="でんさい/手形 振込額（税込）"
        class="border-b lg:border-r lg:border-l"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.cashAmountPreTax)"
        label="現金振込額（税別）"
        class="border-b lg:border-r"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(formData.billAmountPreTax)"
        label="でんさい/手形 振込額（税別）"
        class="border-b lg:border-r lg:border-l"
        append-text="円"
      />
    </div>
  </div>

  <!-- でんさい/手形詳細（該当する場合のみ表示） -->
  <div v-if="formData.billIssueDate || formData.billDueDate" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-indigo-500 pb-2"
    >
      📄 でんさい/手形詳細
    </h3>
    <div
      class="flex-col lg:grid lg:grid-cols-2 gap-4 bg-indigo-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        v-model="formatBillIssueDate"
        label="発生日"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="siteLabel"
        label="サイト"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDisplay
        v-model="formatBillDueDate"
        label="支払期日"
        class="border-b lg:border-r"
      />

      <UiFormRowDisplay
        v-model="billRatioLabel"
        label="比率"
        class="border-b lg:border-r lg:border-l"
      />
    </div>
  </div>

  <!-- 備考 -->
  <div v-if="formData.remarks" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-gray-500 pb-2"
    >
      📝 備考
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
  <div
    class="flex gap-10 my-10 justify-between bg-white p-6 rounded-lg shadow-md"
  >
    <v-btn color="error" size="large" @click="emit('delete')">
      <span class="text-white font-bold px-4">削除</span>
    </v-btn>
    <v-btn color="primaryDark" size="large" @click="onClickToEditPage">
      <span class="font-bold px-4">編集</span>
    </v-btn>
  </div>
</template>
