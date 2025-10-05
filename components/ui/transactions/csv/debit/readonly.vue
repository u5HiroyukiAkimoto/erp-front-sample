<script setup lang="ts">
import dayjs from 'dayjs'
import {
  DEBIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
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

const formatDate = (dateStr: string | null) => {
  if (!dateStr) return ''
  if (dateStr === '-') return '-'
  return dayjs(dateStr).format('YYYY/MM/DD')
}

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

      <UiFormRowDisplay :model-value="debitData.orderCode" label="オーダーID" />

      <UiFormRowDisplay :model-value="debitData.orderName" label="工事名" />

      <UiFormRowDisplay :model-value="debitData.supplierName" label="支払先" />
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
      請求情報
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
