<script setup lang="ts">
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
  SITE_OPTIONS,
  SUBJECT_OPTIONS,
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})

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

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-credit-new')

const onClickToEditPage = () => {
  emit('toEditPage')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

// dummy
const orderItems = [
  { value: 'order123', title: 'order123' },
  { value: 'order456', title: 'order456' },
]

const CUSTOMER_NAME_MAX_LENGTH = 50
const TEXT_AREA_MAX_LENGTH = 512

const paymentMethods = computed(() =>
  // でんさいが選択されている場合、手形は選択できないので手形のactiveをfalseにする
  // 手形が選択されている場合、でんさいは選択できないので手形のactiveをfalseにする
  PAYMENT_METHOD_OPTIONS.map((option) => {
    if (
      option.value === ERMC_NUM &&
      formData.value.paymentMethod.includes(NOTE_PAYMENT_NUM)
    ) {
      return { ...option, active: false }
    }
    if (
      option.value === NOTE_PAYMENT_NUM &&
      formData.value.paymentMethod.includes(ERMC_NUM)
    ) {
      return { ...option, active: false }
    }
    return option
  })
)

// 選択された支払い方法に関するcomputedプロパティ
const isCashSelected = computed(() =>
  formData.value.paymentMethod.includes(CASH_NUM)
)
const isErmcSelected = computed(() =>
  // isDenSaisSelected を isErmcSelected に変更
  formData.value.paymentMethod.includes(ERMC_NUM)
)
const isNotePaymentSelected = computed(() =>
  // isHandNoteSelected を isNotePaymentSelected に変更
  formData.value.paymentMethod.includes(NOTE_PAYMENT_NUM)
)
const paymentMethodCount = computed(() => formData.value.paymentMethod.length)

const isCashOnly = computed(
  () => isCashSelected.value && paymentMethodCount.value === 1
)
const isErmcOnly = computed(
  () => isErmcSelected.value && paymentMethodCount.value === 1
)
const isNotePaymentOnly = computed(
  // isHandNoteOnly を isNotePaymentOnly に変更
  () => isNotePaymentSelected.value && paymentMethodCount.value === 1
)
const isCashAndErmc = computed(
  () =>
    isCashSelected.value &&
    isErmcSelected.value &&
    paymentMethodCount.value === 2
)
const isCashAndNotePayment = computed(
  // isCashAndHandNote を isCashAndNotePayment に変更
  () =>
    isCashSelected.value &&
    isNotePaymentSelected.value &&
    paymentMethodCount.value === 2
)

const expectedCreditDateConfig = computed(() => {
  const visibleAndApplicable =
    isCashOnly.value || isCashAndErmc.value || isCashAndNotePayment.value
  return {
    required: props.isEditable && visibleAndApplicable,
    isEditable: props.isEditable && visibleAndApplicable,
  }
})

const occurrenceDateConfig = computed(() => {
  const visibleAndApplicable =
    isErmcOnly.value ||
    isNotePaymentOnly.value ||
    isCashAndErmc.value ||
    isCashAndNotePayment.value
  return {
    required: props.isEditable && visibleAndApplicable,
    isEditable: props.isEditable && visibleAndApplicable,
  }
})

const siteDataConfig = computed(() => {
  const visibleAndApplicable =
    isErmcOnly.value ||
    isNotePaymentOnly.value ||
    isCashAndErmc.value ||
    isCashAndNotePayment.value
  return {
    required: props.isEditable && visibleAndApplicable,
    isEditable: props.isEditable && visibleAndApplicable, // :disabled の逆
  }
})

const paymentDueDateConfig = computed(() => {
  const visibleAndApplicable =
    isErmcOnly.value ||
    isNotePaymentOnly.value ||
    isCashAndErmc.value ||
    isCashAndNotePayment.value
  return {
    required: props.isEditable && visibleAndApplicable,
    isEditable: props.isEditable && visibleAndApplicable,
  }
})

const paymentRatioConfig = computed(() => {
  const visibleAndApplicable =
    isErmcOnly.value ||
    isNotePaymentOnly.value ||
    isCashAndErmc.value ||
    isCashAndNotePayment.value
  return {
    required: props.isEditable && visibleAndApplicable,
    isEditable: props.isEditable && visibleAndApplicable, // :disabled の逆
  }
})
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.orderNumber"
        :required="isEditable"
        :is-editable
        label="注文書番号"
        tooltip="受注書番号を入力"
        placeholder="例: 123456"
        class="border-b lg:border-r lg:border-l border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.orderId"
        :required="isEditable"
        :is-editable
        label="オーダーID/物件ID"
        tooltip="オーダー名を選択または入力"
        placeholder="例: order123"
        :items="orderItems"
        class="border-b lg:border-r lg:border-t"
      />

      <UiFormRowTextField
        v-model="formData.customerName"
        :required="isEditable"
        :is-editable
        label="顧客名"
        tooltip="顧客名を入力または検索"
        placeholder="例: 株式会社ABC"
        :maxlength="CUSTOMER_NAME_MAX_LENGTH"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.constructionName"
        :is-editable="false"
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: 〇〇工事"
        class="border-b lg:border-r"
      />

      <UiFormRowTextField
        v-model="formData.amountExTax"
        :required="isEditable"
        :is-editable
        label="請求金額（税別）"
        tooltip="請求金額（税別）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.taxRate"
        :required="isEditable"
        :is-editable
        label="税率"
        tooltip="税率を選択"
        :options="TAX_RATE_OPTIONS"
        class="border-b lg:border-r"
      />

      <UiFormRowTextField
        v-model="formData.amountIncTax"
        :required="isEditable"
        :is-editable
        label="請求金額（税込）"
        tooltip="請求金額（税込）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.qualifiedBusinessNumber"
        :required="isEditable"
        :is-editable
        label="適格事業者番号"
        tooltip="適格事業者番号を入力"
        placeholder="例: 1234567890"
        class="border-b lg:border-r"
      />

      <UiFormRowTextField
        v-model="formData.invoiceNumber"
        :required="isEditable"
        :is-editable
        label="請求書番号"
        tooltip="請求書番号を入力"
        placeholder="例: INV-2023-001"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.invoiceDate"
        :required="isEditable"
        :is-editable
        label="請求日"
        tooltip="請求日を入力"
        placeholder="例: 2023/10/01"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.recordingDate"
        :required="isEditable"
        :is-editable
        label="計上日"
        tooltip="計上日を入力"
        placeholder="例: 2023/10/31"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.invoiceType"
        :required="isEditable"
        :is-editable
        label="請求の種別"
        tooltip="請求の種別を選択"
        :options="INVOICE_TYPE_OPTIONS"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.categoryId"
        :required="isEditable"
        :is-editable
        label="科目名"
        tooltip="科目名を選択"
        :options="SUBJECT_OPTIONS"
        class="border-b lg:border-r"
      />

      <UiFormRowCheckbox
        v-model="formData.paymentMethod"
        :required="isEditable"
        :is-editable
        :options="paymentMethods"
        label="入金方法"
        tooltip="入金方法を選択（複数選択可）"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.expectedCreditDate"
        :required="expectedCreditDateConfig.required"
        :is-editable="expectedCreditDateConfig.isEditable"
        :disabled="!expectedCreditDateConfig.isEditable"
        label="入金予定日"
        tooltip="入金予定日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.occurrenceDate"
        :required="occurrenceDateConfig.required"
        :is-editable="occurrenceDateConfig.isEditable"
        :disabled="!occurrenceDateConfig.isEditable"
        label="発生日"
        tooltip="発生日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.siteData"
        :required="siteDataConfig.required"
        :is-editable="siteDataConfig.isEditable"
        :disabled="!siteDataConfig.isEditable"
        :options="SITE_OPTIONS"
        label="サイト"
        tooltip="サイトを30, 60, 90, 120日から選択または入力"
        placeholder="例: 30"
        append-text="日"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.paymentDueDate"
        :required="paymentDueDateConfig.required"
        :is-editable="paymentDueDateConfig.isEditable"
        :disabled="!paymentDueDateConfig.isEditable"
        label="支払期日"
        tooltip="支払期日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowNumberField
        v-model="formData.paymentRatio"
        :required="paymentRatioConfig.required"
        :is-editable="paymentRatioConfig.isEditable"
        :disabled="!paymentRatioConfig.isEditable"
        label="比率"
        tooltip="比率を入力"
        :precision="2"
        placeholder="例: 30"
        append-text="%"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.inspectionDate"
        :required="isEditable"
        :is-editable
        label="検収日"
        tooltip="検収日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowTextarea
        v-model="formData.remarks"
        :is-editable
        :rows="4"
        :maxlength="TEXT_AREA_MAX_LENGTH"
        label="備考"
        tooltip="備考を入力"
        class="lg:col-span-2 border-b lg:border-r lg:border-l"
      />

      <div
        class="lg:col-span-2 flex gap-10 my-10"
        :class="isEditable ? 'justify-center' : 'justify-between'"
      >
        <template v-if="isEditable">
          <v-btn color="gray" @click="emit('cancel')">キャンセル</v-btn>
          <v-btn color="primaryDark" type="submit">{{
            isNewPage ? '登録' : '更新'
          }}</v-btn>
        </template>
        <template v-else>
          <v-btn color="error" @click="emit('delete')">
            <span class="text-white font-bold px-4">削除</span>
          </v-btn>
          <v-btn color="primaryDark" @click="onClickToEditPage">
            <span class="font-bold px-4">編集</span>
          </v-btn>
        </template>
      </div>
    </div>
  </form>
</template>
