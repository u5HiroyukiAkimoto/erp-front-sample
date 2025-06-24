<script setup lang="ts">
import dayjs from 'dayjs'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import {
  SITE_OPTIONS,
  DEBIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const formData = defineModel<TransactionDebitFormData>({
  default: {
    orderNumber: '',
    orderId: '',
    orderCode: '',
    categoryId: 1,
    constructionName: '',
    supplierName: '',
    amountPreTax: '',
    amountWithTax: '',
    taxRate: '10%',
    paymentMethod: [],
    expectedDebitDate: '',
    billIssueDate: '',
    siteData: 0,
    billDueDate: '',
    billRatio: 0,
    remarks: '',
  },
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
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="formData.orderNumber"
      label="注文書番号"
      class="border-b lg:border-r lg:border-l border-t"
    />

    <UiFormRowDisplay
      v-model="formData.orderCode"
      label="オーダーID"
      class="border-b lg:border-r lg:border-t"
    />

    <UiFormRowDisplay
      v-model="formData.constructionName"
      label="工事名"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.supplierName"
      label="支払先"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="subjectLabel"
      label="科目名"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="taxRateLabel"
      label="税率"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formData.qualifiedBusinessNumber"
      label="適格事業者番号"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formatAmount(formData.amountWithTax)"
      label="支払金額（税込）"
      append-text="円"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatAmount(formData.amountPreTax)"
      label="支払金額（税別）"
      append-text="円"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formData.invoiceNumber"
      label="請求書番号"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatInvoiceIssueDate"
      label="請求日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formatRecordingDate"
      label="計上日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatDebitDate"
      label="支払日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="paymentMethodLabels"
      label="支払方法"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatExpectedDebitDate"
      label="支払予定日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formatBillIssueDate"
      label="発生日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="siteLabel"
      label="サイト"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formatBillDueDate"
      label="支払期日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="billRatioLabel"
      label="比率"
      append-text="%"
      class="lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.remarks"
      label="備考"
      cols="6"
      class="border-b border-t lg:border-r lg:border-l lg:col-span-2"
    />

    <div class="lg:col-span-2 flex gap-10 my-10 justify-between">
      <v-btn color="error" @click="emit('delete')">
        <span class="text-white font-bold px-4">削除</span>
      </v-btn>
      <v-btn color="primaryDark" @click="onClickToEditPage">
        <span class="font-bold px-4">編集</span>
      </v-btn>
    </div>
  </div>
</template>
