<script setup lang="ts">
import {
  SITE_OPTIONS,
  SUBJECT_OPTIONS,
  TAX_RATE_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  CASH_NUM, // 追加
  ERMC_NUM, // 追加
  NOTE_PAYMENT_NUM, // 追加
} from '~/constants/transactions/form'
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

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

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}

const route = useRoute()
const isNewPage = computed(() => route.name === 'transactions-debit-new')

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

// FIXME: dummy
const orderItems = [
  { value: 'order123', title: 'order123' },
  { value: 'order456', title: 'order456' },
]
const payeeNameItems = [
  { value: '株式会社サンプル', title: '株式会社サンプル' },
  { value: '株式会社テスト', title: '株式会社テスト' },
]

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
// const DENSAI_NUM = 2 // ERMC_NUM を使用するため削除
const isErmcSelected = computed(() =>
  // isDenSaisSelected を isErmcSelected に変更
  formData.value.paymentMethod.includes(ERMC_NUM)
)
// 手形が選択されているか
// const HAND_NOTE_NUM = 3 // NOTE_PAYMENT_NUM を使用するため削除
const isNotePaymentSelected = computed(() =>
  // isHandNoteSelected を isNotePaymentSelected に変更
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
        class="border-b lg:border-l border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.orderId"
        :required="isEditable"
        :is-editable
        label="オーダーID"
        tooltip="オーダーIDを選択または入力"
        placeholder="例: order123"
        :items="orderItems"
        class="border-b lg:border-t lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.constructionName"
        :is-editable="false"
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: 〇〇工事"
        class="border-b lg:border-l"
      />

      <UiFormRowAutocomplete
        v-model="formData.payeeName"
        :required="isEditable"
        :is-editable
        label="支払先"
        tooltip="支払先を選択または入力"
        placeholder="例: 株式会社サンプル"
        :items="payeeNameItems"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.categoryId"
        :required="isEditable"
        :is-editable
        label="科目名"
        tooltip="科目名を選択"
        :options="SUBJECT_OPTIONS"
        class="border-b lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountExTax"
        :required="isEditable"
        :is-editable
        label="支払金額（税別）"
        tooltip="支払金額（税別）を入力"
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
        class="border-b lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountIncTax"
        :required="isEditable"
        :is-editable
        label="支払金額（税込）"
        tooltip="支払金額（税込）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowCheckbox
        v-model="formData.paymentMethod"
        :required="isEditable"
        :is-editable="isEditable"
        :options="paymentMethods"
        label="支払方法"
        class="border-b lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.expectedDebitDate"
        :required="isEditable && isExpectedDebitDateApplicable"
        :disabled="!isExpectedDebitDateApplicable"
        :is-editable="isEditable"
        label="支払予定日"
        tooltip="支払予定日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.occurrenceDate"
        :required="isEditable && areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :is-editable="isEditable"
        label="発生日"
        tooltip="発生日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.siteData"
        :required="isEditable && areDetailedPaymentFieldsApplicable"
        :is-editable="areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :options="SITE_OPTIONS"
        label="サイト"
        tooltip="サイトを30, 60, 90, 120日から選択または入力"
        placeholder="例: 30"
        append-text="日"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.paymentDueDate"
        :required="isEditable && areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :is-editable="isEditable"
        label="支払期日"
        tooltip="支払期日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowNumberField
        v-model="formData.paymentRatio"
        :required="isEditable && areDetailedPaymentFieldsApplicable"
        :disabled="!areDetailedPaymentFieldsApplicable"
        :is-editable="isEditable"
        label="比率"
        tooltip="比率を入力"
        :precision="2"
        placeholder="例: 30"
        class="border-b lg:border-l"
        append-text="%"
      />

      <UiFormRowTextarea
        v-model="formData.remarks"
        :is-editable
        :rows="4"
        :maxlength="TEXT_AREA_MAX_LENGTH"
        label="備考"
        placeholder="例: 特記事項など"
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
