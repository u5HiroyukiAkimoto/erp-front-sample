<script setup lang="ts">
import dayjs from 'dayjs'
import {
  DEBIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const props = defineProps<{
  debitData: DebitCsvCompletedData
}>()
const { debitData } = toRefs(props)

const subjectLabel = computed(() => {
  const selectedSubject = DEBIT_CATEGORY_OPTIONS.find(
    (option) => String(option.value) === String(debitData.value.categoryId)
  )
  return selectedSubject ? selectedSubject.label : ''
})

const taxRateLabel = computed(() => {
  const selectedTaxRate = TAX_RATE_OPTIONS.find(
    (option) => String(option.value) === String(debitData.value.taxRate)
  )
  return selectedTaxRate ? selectedTaxRate.label : ''
})

// siteLabel not used in the debit readonly view

const paymentMethodLabels = computed(() => {
  return debitData.value.debitMethod
    .map((value) => {
      const selectedMethod = PAYMENT_METHOD_OPTIONS.find(
        (option) => option.value === value
      )
      return selectedMethod ? selectedMethod.label : '-'
    })
    .filter((label) => label)
    .join(', ')
})

const formatDate = (dateStr: string | null) => {
  if (!dateStr) return ''
  if (dateStr === '-') return '-'
  return dayjs(dateStr).format('YYYY/MM/DD')
}

const billRatioLabel = computed(() => {
  if (!debitData.value || !debitData.value.billRatio) return '-'
  return `${debitData.value.billRatio}%`
})

const formatAmount = (amount: number | null) => {
  return amount ? amount.toLocaleString() : '-'
}
</script>

<template>
  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-clipboard-text" size="20" color="primaryDark" />
      基本情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        :model-value="debitData.orderNumber"
        label="注文書番号"
      />

      <UiFormRowDisplay
        :model-value="debitData.orderCode"
        label="オーダーID/物件ID"
      />

      <UiFormRowDisplay
        :model-value="debitData.supplierName"
        label="支払先名"
      />

      <UiFormRowDisplay :model-value="debitData.orderName" label="工事名" />

      <UiFormRowDisplay
        :model-value="`${debitData.employeeLastName} ${debitData.employeeFirstName}`"
        label="担当者名"
      />
    </div>
  </div>

  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-currency-jpy" size="20" color="primaryDark" />
      金額情報
    </h3>
    <div
      v-if="debitData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay
        :model-value="debitData.qualifiedBusinessNumber"
        label="適格事業者番号"
      />

      <UiFormRowDisplay :model-value="taxRateLabel" label="税率" />

      <UiFormRowDisplay
        :model-value="formatAmount(debitData.amountWithTax)"
        label="支払金額（税込）"
        append-text="円"
      />

      <UiFormRowDisplay
        :model-value="formatAmount(debitData.amountPreTax)"
        label="支払金額（税別）"
        append-text="円"
      />
    </div>
  </div>

  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-file-document" size="20" color="primaryDark" />
      出金情報
    </h3>
    <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay :model-value="subjectLabel" label="科目名" />

      <UiFormRowDisplay
        :model-value="debitData.invoiceNumber"
        label="請求書番号"
      />

      <UiFormRowDisplay
        :model-value="formatDate(debitData.invoiceIssueDate)"
        label="請求日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(debitData.recordingDate)"
        label="計上日"
      />

      <UiFormRowDisplay
        :model-value="formatDate(debitData.expectedDebitDate)"
        label="支払予定日"
      />
    </div>
  </div>

  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-credit-card" size="20" color="primaryDark" />
      入金方法・期日情報
    </h3>
    <div
      v-if="debitData"
      class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg"
    >
      <UiFormRowDisplay :model-value="paymentMethodLabels" label="支払方法" />

      <UiFormRowDisplay
        :model-value="formatDate(debitData.debitDate)"
        label="支払日"
      />

      <UiFormRowDisplay
        :model-value="billRatioLabel"
        label="でんさい/手形比率"
      />
    </div>
  </div>

  <div class="mb-8">
    <h3
      class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
    >
      <v-icon icon="mdi-comment-text" size="20" color="primaryDark" />
      備考
    </h3>
    <div class="bg-gray-50 p-4 rounded-lg">
      <UiFormRowDisplay
        :model-value="debitData.remarks"
        label="備考"
        :cols="6"
        class="w-full"
      />
    </div>
  </div>
</template>

```
