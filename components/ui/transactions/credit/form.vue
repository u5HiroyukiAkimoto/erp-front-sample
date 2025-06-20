<script setup lang="ts">
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
  SITE_OPTIONS,
  CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

type Order = {
  value: number
  title: string
}
type Props = {
  orders: Order[]
}

const props = withDefaults(defineProps<Props>(), {
  orders: () => [],
})

const formData = defineModel<TransactionCreditFormData>({
  default: {
    orderNumber: '',
    orderId: 0,
    supplierId: '',
    constructionName: '',
    amountPreTax: null,
    taxRate: null,
    amountWithTax: null,
    qualifiedBusinessNumber: '',
    invoiceNumber: '',
    invoiceDate: null,
    recordingDate: null,
    invoiceType: null,
    categoryId: null,
    paymentMethod: [],
    expectedCreditDate: null,
    billIssueDate: null,
    siteData: null,
    billDueDate: null,
    billRatio: null,
    acceptanceDate: null,
    creditDate: null,
    remarks: '',
  },
})

const emit = defineEmits(['submit', 'cancel', 'update-amount-with-tax'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-credit-new')

const handleAmountWithTaxInput = () => {
  emit('update-amount-with-tax')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

// FIXME: dummy
const supplierNameItems = [
  { value: 1, title: '株式会社サンプル', paymentDay: 25 },
  { value: 2, title: '株式会社テスト', paymentDay: 31 },
]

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
// 入金予定日が選択されているか
const isCashSelected = computed(() =>
  formData.value.paymentMethod.includes(CASH_NUM)
)
// でんさいが選択されているか
const isErmcSelected = computed(() =>
  formData.value.paymentMethod.includes(ERMC_NUM)
)
// 手形が選択されているか
const isNotePaymentSelected = computed(() =>
  formData.value.paymentMethod.includes(NOTE_PAYMENT_NUM)
)
// 入金方法の数をカウント
const paymentMethodCount = computed(() => formData.value.paymentMethod.length)
// 入金方法のみ選択されているか
const isCashOnly = computed(
  () => isCashSelected.value && paymentMethodCount.value === 1
)
// でんさいのみ選択されているか
const isErmcOnly = computed(
  () => isErmcSelected.value && paymentMethodCount.value === 1
)
// 手形のみ選択されているか
const isNotePaymentOnly = computed(
  () => isNotePaymentSelected.value && paymentMethodCount.value === 1
)
// 現金とでんさいが選択されているか
const isCashAndErmc = computed(
  () =>
    isCashSelected.value &&
    isErmcSelected.value &&
    paymentMethodCount.value === 2
)
// 現金と手形が選択されているか
const isCashAndNotePayment = computed(
  // isCashAndHandNote を isCashAndNotePayment に変更
  () =>
    isCashSelected.value &&
    isNotePaymentSelected.value &&
    paymentMethodCount.value === 2
)

const isExpectedCreditDateApplicable = computed(
  () => isCashOnly.value || isCashAndErmc.value || isCashAndNotePayment.value
)
const areDetailedPaymentFieldsApplicable = computed(
  () =>
    isErmcOnly.value ||
    isNotePaymentOnly.value ||
    isCashAndErmc.value ||
    isCashAndNotePayment.value
)

const taxRateOptions = computed(() => {
  if (formData.value.qualifiedBusinessNumber) return TAX_RATE_OPTIONS
  return TAX_RATE_OPTIONS.map((option) =>
    option.value === 'STANDARD_8' ? { ...option, active: false } : option
  )
})
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.orderNumber"
        :required="true"
        label="注文書番号"
        tooltip="受注書番号を入力"
        placeholder="例: 123456"
        class="border-b lg:border-r lg:border-l border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.orderId"
        :required="true"
        label="オーダーID/物件ID"
        tooltip="オーダー名を選択または入力"
        placeholder="例: order123"
        :items="props.orders"
        class="border-b lg:border-r lg:border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.supplierId"
        :required="true"
        label="顧客名"
        tooltip="顧客名を選択"
        placeholder="例: 株式会社ABC"
        :items="supplierNameItems"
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
        v-model="formData.branchCode"
        :required="false"
        label="枝番号"
        tooltip="枝番号を入力"
        placeholder="例: 001-支店"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountPreTax"
        :required="true"
        type="number"
        label="請求金額（税別）"
        tooltip="請求金額（税別）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.taxRate"
        :required="true"
        label="税率"
        tooltip="税率を選択"
        :options="taxRateOptions"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountWithTax"
        :required="true"
        label="請求金額（税込）"
        tooltip="請求金額（税込）を入力"
        type="number"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r"
        @blur="handleAmountWithTaxInput"
      />

      <UiFormRowTextField
        v-model="formData.qualifiedBusinessNumber"
        label="適格事業者番号"
        tooltip="適格事業者番号を入力"
        placeholder="例: 1234567890"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.invoiceNumber"
        :required="true"
        label="請求書番号"
        tooltip="請求書番号を入力"
        placeholder="例: INV-2023-001"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.invoiceDate"
        :required="true"
        label="請求日"
        tooltip="請求日を入力"
        placeholder="例: 2023/10/01"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.recordingDate"
        :required="true"
        label="計上日"
        tooltip="計上日を入力"
        placeholder="例: 2023/10/31"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.invoiceType"
        :required="true"
        label="請求の種別"
        tooltip="請求の種別を選択"
        :options="INVOICE_TYPE_OPTIONS"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.categoryId"
        :required="true"
        label="科目名"
        tooltip="科目名を選択"
        :options="CATEGORY_OPTIONS"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.acceptanceDate"
        :required="true"
        label="検収日"
        tooltip="検収日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.creditDate"
        label="入金日"
        tooltip="入金日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowCheckbox
        v-model="formData.paymentMethod"
        :required="true"
        :options="paymentMethods"
        label="入金方法"
        tooltip="入金方法を選択"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.expectedCreditDate"
        :required="isExpectedCreditDateApplicable"
        :disabled="!isExpectedCreditDateApplicable"
        label="入金予定日"
        tooltip="入金予定日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.billIssueDate"
        :required="areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        label="発生日"
        tooltip="発生日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.siteData"
        :required="areDetailedPaymentFieldsApplicable"
        :is-editable="areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :options="SITE_OPTIONS"
        label="サイト"
        tooltip="サイトを30, 60, 90, 120日から選択または入力"
        placeholder="例: 30"
        append-text="日"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.billDueDate"
        :required="areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        label="支払期日"
        tooltip="支払期日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowNumberField
        v-model="formData.billRatio"
        :required="areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :max-count="100"
        label="比率"
        tooltip="比率を入力"
        placeholder="例: 30"
        class="border-b lg:border-r"
        append-text="%"
      />

      <UiFormRowTextarea
        v-model="formData.remarks"
        :rows="4"
        :maxlength="TEXT_AREA_MAX_LENGTH"
        label="備考"
        tooltip="備考を入力"
        class="lg:col-span-2 border-b lg:border-r lg:border-l"
      />

      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn color="gray" @click="emit('cancel')">キャンセル</v-btn>
        <v-btn color="primaryDark" type="submit">{{
          isNewPage ? '登録' : '更新'
        }}</v-btn>
      </div>
    </div>
  </form>
</template>
