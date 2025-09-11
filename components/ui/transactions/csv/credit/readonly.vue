<script setup lang="ts">
import dayjs from 'dayjs'
import {
  SITE_OPTIONS,
  CREDIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const props = defineProps<{
  creditData: CreditCsvCompletedData
}>()
const { creditData } = toRefs(props)

const subjectLabel = computed(() => {
  const selectedSubject = CREDIT_CATEGORY_OPTIONS.find(
    (option) => String(option.value) === String(creditData.value.categoryId)
  )
  return selectedSubject ? selectedSubject.label : ''
})

const taxRateLabel = computed(() => {
  const selectedTaxRate = TAX_RATE_OPTIONS.find(
    (option) => String(option.value) === String(creditData.value.taxRate)
  )
  return selectedTaxRate ? selectedTaxRate.label : ''
})

const invoiceLabel = computed(() => {
  const selectedInvoiceTypeId = INVOICE_TYPE_OPTIONS.find(
    (option) => String(option.value) === String(creditData.value.invoiceType)
  )
  return selectedInvoiceTypeId ? selectedInvoiceTypeId.label : '-'
})

const siteLabel = computed(() => {
  const selectedSite = SITE_OPTIONS.find(
    (option) => String(option.value) === String(creditData.value.billSiteDays)
  )
  return selectedSite ? selectedSite.label : '-'
})

const paymentMethodLabels = computed(() => {
  const methods = creditData.value.creditMethod
  if (methods === null || methods === undefined) return '-'
  if (typeof methods === 'string' && methods === '') return '-'

  const selectedMethod = PAYMENT_METHOD_OPTIONS.find(
    (option) => String(option.value) === String(methods)
  )
  return selectedMethod ? selectedMethod.label : '-'
})

const formatDate = (dateStr: string | null) => {
  if (!dateStr) return ''
  if (dateStr === '-') return '-'
  return dayjs(dateStr).format('YYYY/MM/DD')
}

const billRatioLabel = computed(() => {
  if (!creditData.value || !creditData.value.billRatio) return '-'
  return `${creditData.value.billRatio}%`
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
      <UiFormRowDisplay
        :model-value="creditData.orderNumber"
        label="注文書番号"
      />

      <UiFormRowDisplay
        :model-value="creditData.orderCode"
        label="オーダーID/物件ID"
      />

      <UiFormRowDisplay :model-value="creditData.supplierName" label="顧客名" />

      <UiFormRowDisplay :model-value="creditData.orderName" label="工事名" />

      <UiFormRowDisplay :model-value="creditData.branchCode" label="枝番号" />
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
    <div
      v-if="creditData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="creditData.qualifiedBusinessNumber"
        label="適格事業者番号"
      />

      <UiFormRowDisplay :model-value="taxRateLabel" label="税率" />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.amountWithTax)"
        label="請求金額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.amountPreTax)"
        label="請求金額（税別）"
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
      <UiFormRowDisplay :model-value="invoiceLabel" label="請求の種別" />

      <UiFormRowDisplay :model-value="subjectLabel" label="科目名" />

      <UiFormRowDisplay
        :model-value="creditData.invoiceNumber"
        label="請求書番号"
      />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.invoiceDate)"
        label="請求日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.recordingDate)"
        label="計上日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.acceptanceDate)"
        label="検収日"
      />
    </div>
  </div>

  <!-- 中間金情報（中間金の場合のみ表示） -->
  <div v-if="creditData.invoiceType === 2" class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-hammer-wrench" size="20" color="primaryDark" />
      中間金内訳
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        :model-value="formatAmount(creditData.interimWipReceivedWithTax)"
        label="未成受入相当額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.interimCompletedWorkWithTax)"
        label="完成出来高相当額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.interimWipReceivedPreTax)"
        label="未成受入相当額（税別）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.interimCompletedWorkPreTax)"
        label="完成出来高相当額（税別）"
        append-text="円"
      />
    </div>
  </div>

  <!-- 入金方法・期日 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-credit-card" size="20" color="primaryDark" />
      入金方法・期日情報
    </h3>
    <div
      v-if="creditData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay :model-value="paymentMethodLabels" label="入金方法" />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.expectedCreditDate)"
        label="現金入金予定日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.creditDate)"
        label="現金入金確認日"
      />

      <UiFormRowDisplay
        :model-value="billRatioLabel"
        label="でんさい/手形比率"
      />
    </div>
  </div>

  <!-- 分割入金情報（分割金額が設定されている場合のみ表示） -->
  <div
    v-if="creditData.cashAmountWithTax || creditData.billAmountWithTax"
    class="mb-8"
  >
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-cash-multiple" size="20" color="primaryDark" />
      分割入金内訳
    </h3>
    <div
      v-if="creditData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="formatAmount(creditData.cashAmountWithTax)"
        label="現金振込額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.billAmountWithTax)"
        label="でんさい/手形 振込額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.cashAmountPreTax)"
        label="現金振込額（税別）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(creditData.billAmountPreTax)"
        label="でんさい/手形 振込額（税別）"
        append-text="円"
      />
    </div>
  </div>

  <!-- でんさい/手形詳細（該当する場合のみ表示） -->
  <div
    v-if="creditData && (creditData.billIssueDate || creditData.billDueDate)"
    class="mb-8"
  >
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-file-document-outline" size="20" color="primaryDark" />
      でんさい/手形詳細
    </h3>
    <div
      v-if="creditData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="formatDate(creditData.billIssueDate)"
        label="発生日"
      />

      <UiFormRowDisplay :model-value="siteLabel" label="サイト" />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.billDueDate)"
        label="支払期日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(creditData.billCreditDate)"
        label="でんさい/手形入金確認日"
      />
    </div>
  </div>

  <!-- 備考 -->
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-comment-text" size="20" color="primaryDark" />
      備考
    </h3>
    <div class="bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        :model-value="creditData.remarks"
        label="備考"
        :cols="6"
        class="w-full"
      />
    </div>
  </div>
</template>
