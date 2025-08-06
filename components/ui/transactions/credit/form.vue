<script setup lang="ts">
import { initialCreditFormData } from '@/stores/transactions/credit'
import {
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
  SITE_OPTIONS,
  CREDIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from '~/constants/transactions/form'
import type {
  TransactionCreditFormData,
  OrderOption,
  SupplierOption,
} from '@/components/containers/transactions/types'

type Props = {
  orders: OrderOption[]
  suppliers: SupplierOption[]
}

const props = defineProps<Props>()

const formData = defineModel<TransactionCreditFormData>({
  default: initialCreditFormData,
})

const emit = defineEmits([
  'submit',
  'cancel',
  'update-amount-with-tax',
  'tax-rate-changed',
  'qualified-business-number-changed',
  'supplier-changed',
  'payment-method-changed',
])

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-credit-new')

const handleAmountWithTaxInput = () => {
  emit('update-amount-with-tax')
}

const handleTaxRateChange = () => {
  emit('tax-rate-changed')
}

const handleQualifiedBusinessNumberChange = () => {
  emit('qualified-business-number-changed')
}

// 顧客変更時のハンドラー
const handleSupplierChange = () => {
  emit('supplier-changed')
}

// 入金方法変更時のハンドラー
const handlePaymentMethodChange = () => {
  emit('payment-method-changed')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

const categoryLabel = computed(() => {
  switch (formData.value.invoiceTypeId) {
    case 1:
      // 着手金の場合は「未成工事受入金」
      return (
        CREDIT_CATEGORY_OPTIONS.find((option) => option.value === 1)?.label ||
        '-'
      )
    case 2:
      // 中間金の場合は表示なし
      return '-'
    case 3:
      // 完了の場合は「完成工事高」
      return (
        CREDIT_CATEGORY_OPTIONS.find((option) => option.value === 2)?.label ||
        '-'
      )
    default:
      return '-'
  }
})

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
// 現金入金予定日が選択されているか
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

// 中間金フィールドの表示条件
const isInterimInvoice = computed(
  () => formData.value.invoiceTypeId === 2 // 中間金の場合
)

// 現金とでんさい/手形の組み合わせの時に分割金額フィールドを表示
const showSplitAmountFields = computed(
  () => isCashAndErmc.value || isCashAndNotePayment.value
)
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <!-- 基本情報 -->
    <div class="mb-8">
      <h3
        class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
      >
        <v-icon icon="mdi-clipboard-text" size="20" color="primaryDark" />
        基本情報
      </h3>
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowTextField
          v-model="formData.orderNumber"
          :required="true"
          label="注文書番号"
          tooltip="受注書番号を入力"
          placeholder="例: 123456"
        />

        <UiFormRowAutocomplete
          v-model="formData.orderId"
          :required="true"
          label="オーダーID/物件ID"
          tooltip="オーダー名を選択または入力"
          placeholder="例: order123"
          :items="props.orders"
        />

        <UiFormRowAutocomplete
          v-model="formData.supplierId"
          :required="true"
          label="顧客名"
          tooltip="顧客名を選択"
          placeholder="例: 株式会社ABC"
          :items="props.suppliers"
          @update:model-value="handleSupplierChange"
        />

        <!-- // 工事名はオーダーを選択時取得するため読み取り専用で表示のみ -->
        <UiFormRowDisplay
          v-model="formData.constructionName"
          label="工事名"
          tooltip="工事名を入力"
        />

        <UiFormRowTextField
          v-model="formData.branchCode"
          :required="false"
          label="枝番号"
          tooltip="枝番号を入力"
          placeholder="例: 001-支店"
        />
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
        <UiFormRowTextField
          v-model="formData.qualifiedBusinessNumber"
          label="適格事業者番号"
          tooltip="適格事業者番号を入力"
          placeholder="例: 1234567890"
          @blur="handleQualifiedBusinessNumberChange"
        />

        <UiFormRowRadio
          v-model="formData.taxRate"
          :required="true"
          label="税率"
          tooltip="税率を選択"
          :options="taxRateOptions"
          @update:model-value="handleTaxRateChange"
        />

        <UiFormRowTextField
          v-model="formData.amountWithTax"
          :required="true"
          label="請求金額（税込）"
          tooltip="請求金額（税込）を入力"
          type="number"
          placeholder="例: 1000000"
          append-text="円"
          @blur="handleAmountWithTaxInput"
        />

        <UiFormRowTextField
          v-model="formData.amountPreTax"
          :required="true"
          type="number"
          label="請求金額（税別）"
          tooltip="請求金額（税別）を入力"
          placeholder="例: 1000000"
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
        <UiFormRowRadio
          v-model="formData.invoiceTypeId"
          :required="true"
          label="請求の種別"
          tooltip="請求の種別を選択"
          :options="INVOICE_TYPE_OPTIONS"
        />

        <UiFormRowDisplay :model-value="categoryLabel" label="科目名" />

        <UiFormRowTextField
          v-model="formData.invoiceNumber"
          :required="true"
          label="請求書番号"
          tooltip="請求書番号を入力"
          placeholder="例: INV-2023-001"
        />

        <UiFormRowDate
          v-model="formData.invoiceDate"
          :required="true"
          label="請求日"
          tooltip="請求日を入力"
          placeholder="例: 2023/10/01"
        />

        <UiFormRowDate
          v-model="formData.recordingDate"
          :required="true"
          label="計上日"
          tooltip="計上日を入力"
          placeholder="例: 2023/10/31"
        />

        <UiFormRowDate
          v-model="formData.acceptanceDate"
          :required="true"
          label="検収日"
          tooltip="検収日を入力"
          placeholder="例: 2023/11/30"
        />
      </div>
    </div>

    <!-- 中間金情報（中間金の場合のみ表示） -->
    <div v-if="isInterimInvoice" class="mb-8">
      <h3
        class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
      >
        <v-icon icon="mdi-hammer-wrench" size="20" color="primaryDark" />
        中間金内訳
      </h3>
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowTextField
          v-model="formData.interimWipReceivedWithTax"
          :required="isInterimInvoice"
          type="number"
          label="未成受入相当額（税込）"
          tooltip="中間金内 未成受入相当額（税込）を入力"
          placeholder="例: 500000"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.interimCompletedWorkWithTax"
          :required="isInterimInvoice"
          type="number"
          label="完成出来高相当額（税込）"
          tooltip="中間金内 完成出来高相当額（税込）を入力"
          placeholder="例: 500000"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.interimWipReceivedPreTax"
          :required="isInterimInvoice"
          type="number"
          label="未成受入相当額（税別）"
          tooltip="中間金内 未成受入相当額（税別）を入力"
          placeholder="例: 500000"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.interimCompletedWorkPreTax"
          :required="isInterimInvoice"
          type="number"
          label="完成出来高相当額（税別）"
          tooltip="中間金内 完成出来高相当額（税別）を入力"
          placeholder="例: 500000"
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
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowCheckbox
          v-model="formData.paymentMethod"
          :required="true"
          :options="paymentMethods"
          label="入金方法"
          tooltip="入金方法を選択"
          @update:model-value="handlePaymentMethodChange"
        />

        <UiFormRowDate
          v-model="formData.expectedCreditDate"
          :required="isExpectedCreditDateApplicable"
          :disabled="!isExpectedCreditDateApplicable"
          label="現金入金予定日"
          tooltip="現金入金予定日を入力"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowDate
          v-model="formData.creditDate"
          label="入金日"
          tooltip="入金日を入力"
          placeholder="例: 2023/11/30"
        />

        <!-- 入金確認日 -->
        <UiFormRowDate
          v-model="formData.cashCreditConfirmationDate"
          :disabled="!isCashSelected"
          label="現金入金確認日"
          tooltip="現金入金確認日を入力"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowNumberField
          v-model="formData.billRatio"
          :required="areDetailedPaymentFieldsApplicable"
          :max-count="100"
          label="でんさい/手形比率"
          tooltip="でんさい/手形比率を入力"
          placeholder="例: 30"
          append-text="%"
        />
      </div>
    </div>

    <!-- 分割入金情報（現金+でんさい/手形の場合のみ表示） -->
    <div v-if="showSplitAmountFields" class="mb-8">
      <h3
        class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
      >
        <v-icon icon="mdi-cash-multiple" size="20" color="primaryDark" />
        分割入金内訳
      </h3>
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowTextField
          v-model="formData.cashAmountWithTax"
          :required="showSplitAmountFields"
          type="number"
          label="現金振込額（税込）"
          tooltip="現金振込額（税込）を入力"
          placeholder="例: 500000"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.billAmountWithTax"
          :required="showSplitAmountFields"
          type="number"
          label="でんさい/手形 振込額（税込）"
          tooltip="でんさい/手形 振込額（税込）を入力"
          placeholder="例: 500000"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.cashAmountPreTax"
          :required="showSplitAmountFields"
          type="number"
          label="現金振込額（税別）"
          tooltip="現金振込額（税別）を入力"
          placeholder="例: 454545"
          append-text="円"
        />

        <UiFormRowTextField
          v-model="formData.billAmountPreTax"
          :required="showSplitAmountFields"
          type="number"
          label="でんさい/手形 振込額（税別）"
          tooltip="でんさい/手形 振込額（税別）を入力"
          placeholder="例: 454545"
          append-text="円"
        />
      </div>
    </div>

    <!-- でんさい/手形詳細（でんさい/手形が選択された場合のみ表示） -->
    <div v-if="areDetailedPaymentFieldsApplicable" class="mb-8">
      <h3
        class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-600 pb-2 flex items-center gap-2"
      >
        <v-icon
          icon="mdi-file-document-outline"
          size="20"
          color="primaryDark"
        />
        でんさい/手形詳細
      </h3>
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowDate
          v-model="formData.billIssueDate"
          :required="areDetailedPaymentFieldsApplicable"
          label="発生日"
          tooltip="発生日を入力"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowRadio
          v-model="formData.siteData"
          :required="areDetailedPaymentFieldsApplicable"
          :is-editable="areDetailedPaymentFieldsApplicable"
          :options="SITE_OPTIONS"
          label="サイト"
          tooltip="サイトを30, 60, 90, 120日から選択または入力"
          placeholder="例: 30"
          append-text="日"
        />

        <UiFormRowDate
          v-model="formData.billDueDate"
          :required="areDetailedPaymentFieldsApplicable"
          label="支払期日"
          tooltip="支払期日を入力"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowDate
          v-model="formData.billCreditConfirmationDate"
          :disabled="!isErmcSelected && !isNotePaymentSelected"
          label="でんさい/手形入金確認日"
          tooltip="でんさい/手形入金確認日を入力"
          placeholder="例: 2023/11/30"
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
        <UiFormRowTextarea
          v-model="formData.remarks"
          :rows="4"
          :maxlength="TEXT_AREA_MAX_LENGTH"
          label="備考"
          tooltip="備考を入力"
          class="w-full"
        />
      </div>
    </div>

    <!-- 操作ボタン -->
    <div class="flex gap-10 my-10 justify-center p-6">
      <v-btn color="gray" size="large" @click="emit('cancel')">
        キャンセル
      </v-btn>
      <v-btn color="primaryDark" size="large" type="submit">
        {{ isNewPage ? '登録' : '更新' }}
      </v-btn>
    </div>
  </form>
</template>
