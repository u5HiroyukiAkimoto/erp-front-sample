<script setup lang="ts">
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

const formData = defineModel<TransactionCreditFormData>({
  default: {
    orderNumber: '',
    orderId: '',
    customerName: '',
    constructionName: '',
    amountExTax: null,
    taxRate: null,
    amountIncTax: null,
    qualifiedBusinessNumber: '',
    invoiceNumber: '',
    invoiceDate: null,
    recordingDate: null,
    invoiceType: null,
    categoryId: null,
    paymentMethod: [],
    expectedCreditDate: null,
    occurrenceDate: null,
    siteData: null,
    paymentDueDate: null,
    paymentRatio: null,
    inspectionDate: null,
    remarks: '',
  },
})

const emit = defineEmits(['delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}
</script>

<template>
  <div class="flex-col lg:grid lg:grid-cols-2">
    <UiFormRowDisplay
      v-model="formData.orderNumber"
      label="注文書番号"
      tooltip="受注書番号を入力"
      class="border-b lg:border-r lg:border-l border-t"
    />

    <UiFormRowDisplay
      v-model="formData.orderId"
      label="オーダーID/物件ID"
      tooltip="オーダー名を選択または入力"
      class="border-b lg:border-r lg:border-t"
    />

    <UiFormRowDisplay
      v-model="formData.customerName"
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
      v-model="formData.amountExTax"
      label="請求金額（税別）"
      tooltip="請求金額（税別）を入力"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.taxRate"
      label="税率"
      tooltip="税率を選択"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.amountIncTax"
      label="請求金額（税込）"
      tooltip="請求金額（税込）を入力"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.qualifiedBusinessNumber"
      label="適格事業者番号"
      tooltip="適格事業者番号を入力"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.invoiceNumber"
      label="請求書番号"
      tooltip="請求書番号を入力"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.invoiceDate"
      label="請求日"
      tooltip="請求日を入力"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.recordingDate"
      label="計上日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.invoiceType"
      label="請求の種別"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.categoryId"
      label="科目名"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.paymentMethod"
      label="入金方法"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.expectedCreditDate"
      label="入金予定日"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.occurrenceDate"
      label="発生日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.siteData"
      label="サイト"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.paymentDueDate"
      label="支払期日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.paymentRatio"
      label="比率"
      class="border-b lg:border-r lg:border-l"
    />

    <UiFormRowDisplay
      v-model="formData.inspectionDate"
      label="検収日"
      class="border-b lg:border-r"
    />

    <UiFormRowDisplay
      v-model="formData.remarks"
      label="備考"
      cols="6"
      class="border-b lg:border-r lg:border-l lg:col-span-2"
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
