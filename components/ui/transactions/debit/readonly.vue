<script setup lang="ts">
import dayjs from 'dayjs'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import {
  SITE_OPTIONS,
  SUBJECT_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'

const formData = defineModel<TransactionDebitFormData>({
  default: {
    orderNumber: '',
    orderId: '',
    categoryId: 1,
    constructionName: '',
    payeeName: '',
    amountExTax: '',
    amountIncTax: '',
    taxRate: '10%',
    paymentMethod: [],
    expectedDebitDate: '',
    occurrenceDate: '',
    siteData: 0,
    paymentDueDate: '',
    paymentRatio: 0,
    remarks: '',
  },
})

const emit = defineEmits(['delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}

const subjectLabel = computed(() => {
  const selectedSubject = SUBJECT_OPTIONS.find(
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

const paymentMethodLabels = computed(() => {
  return formData.value.paymentMethod
    .map((value) => {
      const selectedMethod = PAYMENT_METHOD_OPTIONS.find(
        (option) => option.value === value
      )
      return selectedMethod ? selectedMethod.label : ''
    })
    .filter((label) => label)
    .join(', ')
})

const siteLabel = computed(() => {
  const selectedSite = SITE_OPTIONS.find(
    (option) => option.value === formData.value.siteData
  )
  return selectedSite ? selectedSite.label : ''
})

const formatExpectedDebitDate = computed(() => {
  return formData.value.expectedDebitDate
    ? dayjs(formData.value.expectedDebitDate).format('YYYY/MM/DD')
    : ''
})

const formatOccurrenceDate = computed(() => {
  return formData.value.occurrenceDate
    ? dayjs(formData.value.occurrenceDate).format('YYYY/MM/DD')
    : ''
})

const formatPaymentDueDate = computed(() => {
  return formData.value.paymentDueDate
    ? dayjs(formData.value.paymentDueDate).format('YYYY/MM/DD')
    : ''
})
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="formData.orderNumber"
      label="注文書番号"
      class="border-b lg:border-r lg:border-l border-t"
    />

    <UiFormRowDisplay
      v-model="formData.orderId"
      label="オーダーID"
      class="border-b lg:border-r lg:border-t"
    />

    <UiFormRowDisplay
      v-model="formData.constructionName"
      label="工事名"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.payeeName"
      label="支払先"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="subjectLabel"
      label="科目名"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.amountExTax"
      label="支払金額（税別）"
      append-text="円"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="taxRateLabel"
      label="税率"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.amountIncTax"
      label="支払金額（税込）"
      append-text="円"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="paymentMethodLabels"
      label="支払方法"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="formatExpectedDebitDate"
      label="支払予定日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatOccurrenceDate"
      label="発生日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      :model-value="siteLabel"
      label="サイト"
      append-text="日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      :model-value="formatPaymentDueDate"
      label="支払期日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.paymentRatio"
      label="比率"
      append-text="%"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.remarks"
      label="備考"
      class="lg:col-span-2 border-b lg:border-r lg:border-l"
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
