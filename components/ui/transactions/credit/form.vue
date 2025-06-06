<script setup lang="ts">
import {
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  SUBJECT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  SB_RELATED_WORK_OPTIONS,
} from '~/constants/transactions/form'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props
// defineModelを使用して双方向バインディングを実装
const formData = defineModel<TransactionCreditFormData>({
  default: {
    siteId: '',
    orderId: '',
    customerName: '',
    workName: '',
    amountExTax: '',
    taxRate: '10%',
    amountIncTax: '',
    communicationNumber: '',
    invoiceNumber: '',
    invoiceDate: '',
    accountingDate: '',
    paymentDueDate: '',
    invoiceType: '着手金',
    subjectName: '未成工事受入金',
    paymentMethod: ['現金振込'],
    paymentRatio: 0,
    siteData: null,
    inspectionDate: '',
    SBRelatedWork: false,
    remarks: '',
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete', 'toEditPage'])

const onClickToEditPage = () => {
  emit('toEditPage')
}

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

// dummy
const siteItems = [
  { value: 'site123', title: 'site123' },
  { value: 'site456', title: 'site456' },
]
const orderItems = [
  { value: 'order123', title: 'order123' },
  { value: 'order456', title: 'order456' },
]

const CUSTOMER_NAME_MAX_LENGTH = 50
const WORK_NAME_MAX_LENGTH = 100
const TEXT_AREA_MAX_LENGTH = 512

// でんさいが選択されているか
const isDenSaisSelected = computed(() =>
  formData.value.paymentMethod.includes('でんさい')
)
// 手形が選択されているか
const isHandNoteSelected = computed(() =>
  formData.value.paymentMethod.includes('手形')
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
        class="border-b lg:border-r lg:border-l border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.siteId"
        :is-editable
        placeholder="例: site123"
        label="サイトID"
        tooltip="サイト名を選択または入力"
        :items="siteItems"
        class="border-b lg:border-r lg:border-t"
      />

      <UiFormRowAutocomplete
        v-model="formData.orderId"
        :required="isEditable"
        :is-editable
        label="オーダーID/物件ID"
        tooltip="オーダー名を選択または入力"
        placeholder="例: order123"
        :items="orderItems"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.customerName"
        :required="isEditable"
        :is-editable
        label="顧客名"
        tooltip="顧客名を入力または検索"
        placeholder="例: 株式会社ABC"
        :maxlength="CUSTOMER_NAME_MAX_LENGTH"
        class="border-b lg:border-r"
      />

      <UiFormRowTextField
        v-model="formData.workName"
        :required="isEditable"
        :is-editable
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: オフィスビル建設"
        :maxlength="WORK_NAME_MAX_LENGTH"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountExTax"
        :required="isEditable"
        :is-editable
        label="請求金額（税別）"
        tooltip="請求金額（税別）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.taxRate"
        :required="isEditable"
        :is-editable
        label="税率"
        tooltip="税率を選択"
        :options="TAX_RATE_OPTIONS"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.amountIncTax"
        :required="isEditable"
        :is-editable
        label="請求金額（税込）"
        tooltip="請求金額（税込）を入力"
        placeholder="例: 1000000"
        append-text="円"
        class="border-b lg:border-r"
      />

      <UiFormRowTextField
        v-model="formData.communicationNumber"
        :required="isEditable"
        :is-editable
        label="適格事業者番号"
        tooltip="適格事業者番号を入力"
        placeholder="例: 1234567890"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowTextField
        v-model="formData.invoiceNumber"
        :required="isEditable"
        :is-editable
        label="請求書番号"
        tooltip="請求書番号を入力"
        placeholder="例: INV-2023-001"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.invoiceDate"
        :required="isEditable"
        :is-editable
        label="請求日"
        tooltip="請求日を入力"
        placeholder="例: 2023/10/01"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowDate
        v-model="formData.accountingDate"
        :required="isEditable"
        :is-editable
        label="計上日"
        tooltip="計上日を入力"
        placeholder="例: 2023/10/31"
        class="border-b lg:border-r"
      />

      <UiFormRowDate
        v-model="formData.paymentDueDate"
        :required="isEditable"
        :is-editable
        label="入金予定日"
        tooltip="入金予定日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.invoiceType"
        :required="isEditable"
        :is-editable
        label="請求の種別"
        tooltip="請求の種別を選択"
        :options="INVOICE_TYPE_OPTIONS"
        class="border-b lg:border-r"
      />

      <UiFormRowRadio
        v-model="formData.subjectName"
        :required="isEditable"
        :is-editable
        label="科目名"
        tooltip="科目名を選択"
        :options="SUBJECT_OPTIONS"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowCheckbox
        v-model="formData.paymentMethod"
        :required="isEditable"
        :is-editable
        :options="PAYMENT_METHOD_OPTIONS"
        label="入金方法"
        tooltip="入金方法を選択（複数選択可）"
        class="border-b lg:border-r"
      />

      <UiFormRowNumberField
        v-model="formData.paymentRatio"
        :required="isEditable"
        :disabled="!isDenSaisSelected && !isHandNoteSelected"
        :is-editable
        label="比率"
        tooltip="比率を入力"
        :precision="2"
        placeholder="例: 30"
        class="border-b lg:border-r lg:border-l"
        append-text="%"
      />

      <UiFormRowNumberField
        v-model="formData.siteData"
        :required="isEditable && (isDenSaisSelected || isHandNoteSelected)"
        :disabled="!isDenSaisSelected && !isHandNoteSelected"
        :is-editable
        label="サイト日"
        tooltip="サイト日を入力"
        placeholder="例: 30"
        class="border-b lg:border-r"
        append-text="日"
      />

      <UiFormRowDate
        v-model="formData.inspectionDate"
        :required="isEditable"
        :is-editable
        label="検収日"
        tooltip="検収日を入力"
        placeholder="例: 2023/11/30"
        class="border-b lg:border-r lg:border-l"
      />

      <UiFormRowRadio
        v-model="formData.SBRelatedWork"
        :required="isEditable"
        :is-editable
        label="SB関連工事"
        tooltip="SB関連工事を選択"
        :options="SB_RELATED_WORK_OPTIONS"
        class="border-b lg:border-r"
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
          <v-btn color="primaryDark" type="submit">登録</v-btn>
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
