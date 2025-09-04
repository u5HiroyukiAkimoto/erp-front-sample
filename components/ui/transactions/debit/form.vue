<script setup lang="ts">
import { initialDebitFormData } from '@/stores/transactions/debit'
import {
  SITE_OPTIONS,
  DEBIT_CATEGORY_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  CASH_NUM,
  ERMC_NUM,
  NOTE_PAYMENT_NUM,
} from '~/constants/transactions/form'
import type {
  TransactionDebitFormData,
  OrderOption,
  SupplierOption,
} from '@/components/containers/transactions/types'

type Props = {
  orders: OrderOption[]
  suppliers: SupplierOption[]
}

const props = defineProps<Props>()

const formData = defineModel<TransactionDebitFormData>({
  default: initialDebitFormData,
})

const emit = defineEmits([
  'submit',
  'cancel',
  'delete',
  'toEditPage',
  'update-amount-with-tax',
  'tax-rate-changed',
  'qualified-business-number-changed',
  'supplier-changed',
  'payment-method-changed',
])

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-debit-new')

// ユーザーが税込金額を入力したときのハンドラー
const handleAmountWithTaxInput = () => {
  emit('update-amount-with-tax')
}

// 税率変更時のハンドラー
const handleTaxRateChange = () => {
  emit('tax-rate-changed')
}

// 適格事業者番号変更時のハンドラー
const handleQualifiedBusinessNumberChange = () => {
  emit('qualified-business-number-changed')
}

// 支払先変更時のハンドラー
const handleSupplierChange = () => {
  emit('supplier-changed')
}

// 支払方法変更時のハンドラー
const handlePaymentMethodChange = () => {
  emit('payment-method-changed')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

const TEXT_AREA_MAX_LENGTH = 512

// 追加: 支払方法の制御ロジック
const paymentMethods = computed(() =>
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

// でんさいが選択されているか
const isErmcSelected = computed(() =>
  formData.value.paymentMethod.includes(ERMC_NUM)
)
// 手形が選択されているか
const isNotePaymentSelected = computed(() =>
  formData.value.paymentMethod.includes(NOTE_PAYMENT_NUM)
)
// 現金が選択されているか
const isCashSelected = computed(() =>
  formData.value.paymentMethod.includes(CASH_NUM)
)
// 支払方法の数をカウント
const paymentMethodCount = computed(() => formData.value.paymentMethod.length)
// 現金のみ選択されているか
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
  () =>
    isCashSelected.value &&
    isNotePaymentSelected.value &&
    paymentMethodCount.value === 2
)

const isExpectedDebitDateApplicable = computed(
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
          tooltip="外注、材料会社へ送る注文書に記載の番号を入力してください。"
          placeholder="例: 123456"
        />

        <UiFormRowAutocomplete
          v-model="formData.orderId"
          :required="true"
          label="オーダーID"
          tooltip="工事、保守を問わず、入出金管理を行う1つ1つの案件管理用のコードを入力してください。部分一致で検索可。"
          placeholder="例: order123"
          :items="props.orders"
        />

        <!-- // 工事名はオーダーを選択時取得するため読み取り専用で表示のみ -->
        <UiFormRowDisplay
          v-model="formData.constructionName"
          label="工事名"
          tooltip="工事や業務の名称を入力してください。部分一致で検索が可能で、登録済みの工事名の候補が表示されます。文字数は50文字程度まで入力可能です。"
        />

        <UiFormRowAutocomplete
          v-model="formData.supplierId"
          :required="true"
          label="支払先"
          tooltip="支払先の名称を入力してください。文字を入力すると候補が表示されますので、一覧から選択してください。システムに登録のない会社の場合、法人格（株式会社など）も含めて正確に入力してください。"
          placeholder="例: 株式会社サンプル"
          :items="suppliers"
          @update:model-value="handleSupplierChange"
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
          tooltip="システムに登録済みの会社の場合、自動で表示されます。適格請求書発行事業者（インボイス制度）の登録番号は「T」から始まる半角数字13桁です。適格事業者でない場合は空欄にしてください。"
          placeholder="例: 1234567890"
          @blur="handleQualifiedBusinessNumberChange"
        />

        <UiFormRowRadio
          v-model="formData.taxRate"
          :required="true"
          label="税率"
          tooltip="税率を選択してください。"
          :options="taxRateOptions"
          @update:model-value="handleTaxRateChange"
        />

        <UiFormRowTextField
          v-model="formData.amountWithTax"
          :required="true"
          type="number"
          label="支払金額（税込）"
          tooltip="請求金額（税込）を半角数字で入力してください（例：999999999）。カンマや記号（¥）は入力せず、純粋な数値のみを入力してください。"
          placeholder="例: 1000000"
          append-text="円"
          @blur="handleAmountWithTaxInput"
        />

        <UiFormRowTextField
          v-model="formData.amountPreTax"
          :required="true"
          type="number"
          label="支払金額（税別）"
          tooltip="請求金額（税別）を半角数字で入力してください（例：999999999）。税込金額と税率、適格事業者であるかどうかから自動計算されます。小数点以下が発生した場合は必要に応じて修正してください。"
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
          v-model="formData.categoryId"
          :required="true"
          label="科目名"
          tooltip="「外注費」「材料費」「立替金」のいずれかをプルダウンから選択してください。選択内容に応じて、対応する科目コードが自動で設定されます。"
          :options="DEBIT_CATEGORY_OPTIONS"
        />

        <UiFormRowTextField
          v-model="formData.invoiceNumber"
          label="請求書番号"
          tooltip="支払先発行した請求書に記載している番号を入力してください。"
          placeholder="例: 1234567890"
        />

        <UiFormRowDate
          v-model="formData.invoiceIssueDate"
          :required="true"
          label="請求日"
          tooltip="請求書発行日を入力してください。"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowDate
          v-model="formData.recordingDate"
          :required="true"
          label="計上日"
          tooltip="売上を計上する月の最終日。※システムで自動生成される場合があります。"
          placeholder="例: 2023/11/30"
        />
      </div>
    </div>

    <!-- 支払方法・期日 -->
    <div class="mb-8">
      <h3
        class="text-lg font-semibold text-gray-700 mb-4 border-b-2 border-blue-500 pb-2 flex items-center gap-2"
      >
        <v-icon icon="mdi-credit-card" size="20" color="primaryDark" />
        支払方法・期日情報
      </h3>
      <div class="flex-col lg:grid lg:grid-cols-2 bg-gray-50 p-4 rounded-lg">
        <UiFormRowCheckbox
          v-model="formData.paymentMethod"
          :required="true"
          :options="paymentMethods"
          label="支払方法"
          tooltip="現金振込・でんさい・手形の該当するものにチェックを入れてください"
          @update:model-value="handlePaymentMethodChange"
        />

        <UiFormRowDate
          v-model="formData.expectedDebitDate"
          :required="isExpectedDebitDateApplicable"
          :disabled="!isExpectedDebitDateApplicable"
          label="支払予定日"
          tooltip="この支払が実行される予定の日付を入力してください（YYYY/MM/DD）。取引先との契約条件や締日に基づいて設定します。"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowDate
          v-model="formData.debitDate"
          label="支払日"
          tooltip="実際に支払を行った日を入力してください。"
          placeholder="例: 2023/11/30"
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
          :disabled="!areDetailedPaymentFieldsApplicable"
          label="発生日"
          tooltip="手形、でんさいの発生日を入力してください。"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowRadio
          v-model="formData.siteData"
          :required="areDetailedPaymentFieldsApplicable"
          :is-editable="areDetailedPaymentFieldsApplicable"
          :disabled="!areDetailedPaymentFieldsApplicable"
          :options="SITE_OPTIONS"
          label="サイト"
          tooltip="手形、でんさいの日数を入力してください。"
          placeholder="例: 30"
          append-text="日"
        />

        <UiFormRowDate
          v-model="formData.billDueDate"
          :required="areDetailedPaymentFieldsApplicable"
          :disabled="!areDetailedPaymentFieldsApplicable"
          label="支払期日"
          tooltip="手形、でんさいに記載の支払期日を入力してください。"
          placeholder="例: 2023/11/30"
        />

        <UiFormRowNumberField
          v-model="formData.billRatio"
          :required="areDetailedPaymentFieldsApplicable"
          :disabled="!areDetailedPaymentFieldsApplicable"
          :max-count="100"
          label="比率"
          tooltip="でんさいや手形での発行がある場合に必須です。請求金額のうち、でんさい・手形で受け取る金額の割合（％）を入力してください。"
          placeholder="例: 30"
          append-text="%"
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
          tooltip="必要に応じて備考を入力してください（512文字まで）"
          placeholder="例: 特記事項など"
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
