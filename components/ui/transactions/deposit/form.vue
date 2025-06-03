<script setup lang="ts">
import {
  TAX_RATE_OPTIONS,
  INVOICE_TYPE_OPTIONS,
  SUBJECT_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  SB_RELATED_WORK_OPTIONS,
} from '~/constants/transactions/form'
import type { TransactionDepositFormData } from '@/components/containers/transactions/types'

type Props = {
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// defineModelを使用して双方向バインディングを実装
const formData = defineModel<TransactionDepositFormData>({
  default: () => ({
    departmentCode: '',
    departmentName: '',
    projectCode: '',
    projectName: '',
    orderNumber: '',
    siteId: '',
    orderId: '',
    customerCode: '',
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
    paymentDate: '',
    SBRelatedWork: false,
    remarks: '',
  }),
})

const emit = defineEmits(['submit', 'cancel'])

// フォーム送信
const handleSubmit = () => {
  emit('submit')
}

const projectItems = [
  '新規開発プロジェクト',
  '保守運用プロジェクト',
  'リニューアルプロジェクト',
]

const DEPARTMENT_MAX_LENGTH = 2
const DEPARTMENT_NAME_MAX_LENGTH = 20
const PROJECT_NAME_MAX_LENGTH = 50
const CUSTOMER_NAME_MAX_LENGTH = 50
const WORK_NAME_MAX_LENGTH = 100
const TEXT_AREA_MAX_LENGTH = 512
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid grid-cols-1 md:grid-cols-2">
      <UiFormRowTextField
        v-model="formData.departmentCode"
        :required="true"
        :is-editable
        label="部門コード"
        tooltip="部門コードを入力または検索"
        placeholder="99"
        class="border"
        :maxlength="DEPARTMENT_MAX_LENGTH"
      />

      <UiFormRowTextField
        v-model="formData.departmentName"
        :required="true"
        :is-editable
        label="部門名"
        tooltip="部門名を入力または検索"
        placeholder="例: 営業部"
        class="border-r border-b border-t"
        :maxlength="DEPARTMENT_NAME_MAX_LENGTH"
      />

      <UiFormRowTextField
        v-model="formData.projectCode"
        :required="true"
        :is-editable="false"
        label="プロジェクトコード"
        tooltip="プロジェクトコードはプロジェクト選択後に自動入力されます"
        class="border-r border-b border-l"
      />

      <UiFormRowAutocomplete
        v-model="formData.projectName"
        :required="true"
        :is-editable
        label="プロジェクト名"
        tooltip="プロジェクト名を入力または検索"
        placeholder="例: 新規開発プロジェクト"
        class="border-b border-r"
        :items="projectItems"
        :maxlength="PROJECT_NAME_MAX_LENGTH"
      />

      <UiFormRowTextField
        v-model="formData.orderNumber"
        :required="true"
        :is-editable
        label="注文書番号"
        tooltip="受注書番号を入力"
        placeholder="例: 123456"
        class="border-b border-r border-l"
      />

      <UiFormRowTextField
        v-model="formData.siteId"
        :is-editable
        label="サイトID"
        tooltip="サイトIDを入力"
        placeholder="例: site123"
        class="border-b border-r"
      />

      <UiFormRowTextField
        v-model="formData.orderId"
        :required="true"
        :is-editable
        class="col-span-2 border-b border-r border-l"
        label="オーダーID/物件ID"
        tooltip="オーダーIDまたは物件IDを入力"
        placeholder="例: order123"
      />

      <UiFormRowTextField
        v-model="formData.customerCode"
        :required="true"
        :is-editable
        label="顧客コード"
        tooltip="顧客コードを入力または検索"
        placeholder="例: C001"
        class="border-r border-b border-l"
      />

      <UiFormRowTextField
        v-model="formData.customerName"
        :required="true"
        :is-editable
        label="顧客名"
        tooltip="顧客名を入力または検索"
        placeholder="例: 株式会社ABC"
        class="border-b border-r"
        :maxlength="CUSTOMER_NAME_MAX_LENGTH"
      />

      <UiFormRowTextField
        v-model="formData.workName"
        :required="true"
        :is-editable
        class="col-span-2 border-b border-r border-l"
        label="工事名"
        tooltip="工事名を入力"
        placeholder="例: オフィスビル建設"
        :maxlength="WORK_NAME_MAX_LENGTH"
      />

      <UiFormRowTextField
        v-model="formData.amountExTax"
        :required="true"
        :is-editable
        label="請求金額（税別）"
        tooltip="請求金額（税別）を入力"
        placeholder="例: 1000000"
        class="border-b border-r border-l"
        append-text="円"
      />

      <UiFormRowRadio
        v-model="formData.taxRate"
        :required="true"
        :is-editable
        label="税率"
        tooltip="税率を選択"
        :options="TAX_RATE_OPTIONS"
        class="border-b border-r"
      />

      <UiFormRowTextField
        v-model="formData.amountIncTax"
        :required="true"
        :is-editable
        label="請求金額（税込）"
        tooltip="請求金額（税込）を入力"
        placeholder="例: 1000000"
        class="border-b border-r border-l"
        append-text="円"
      />

      <UiFormRowTextField
        v-model="formData.communicationNumber"
        :required="true"
        :is-editable
        label="適格事業者番号"
        tooltip="適格事業者番号を入力"
        placeholder="例: 1234567890"
        class="border-b border-r"
      />

      <UiFormRowTextField
        v-model="formData.invoiceNumber"
        :required="true"
        :is-editable
        label="請求書番号"
        tooltip="請求書番号を入力"
        placeholder="例: INV-2023-001"
        class="border-b border-r border-l"
      />

      <UiFormRowDate
        v-model="formData.invoiceDate"
        :required="true"
        :is-editable
        label="請求日"
        tooltip="請求日を入力"
        placeholder="例: 2023/10/01"
        class="border-b border-r"
      />

      <UiFormRowDate
        v-model="formData.accountingDate"
        :required="true"
        :is-editable
        label="計上日"
        tooltip="計上日を入力"
        placeholder="例: 2023/10/31"
        class="border-b border-r border-l"
      />

      <UiFormRowDate
        v-model="formData.paymentDueDate"
        :required="true"
        :is-editable
        label="入金予定日"
        tooltip="入金予定日を入力"
        placeholder="例: 2023/11/30"
        class="border-b border-r"
      />

      <UiFormRowRadio
        v-model="formData.invoiceType"
        :required="true"
        :is-editable
        label="請求の種別"
        tooltip="請求の種別を選択"
        :options="INVOICE_TYPE_OPTIONS"
        class="border-b border-r border-l"
      />

      <UiFormRowRadio
        v-model="formData.subjectName"
        :required="true"
        :is-editable
        label="科目名"
        tooltip="科目名を選択"
        :options="SUBJECT_OPTIONS"
        class="border-b border-r"
      />

      <UiFormRowCheckbox
        v-model="formData.paymentMethod"
        :required="true"
        :is-editable
        :options="PAYMENT_METHOD_OPTIONS"
        label="入金方法"
        tooltip="入金方法を選択（複数選択可）"
        class="border-b border-r border-l"
      >
        <div class="flex items-center gap-2">
          <span>比率</span>
          <UiFormRowInnerNumberField
            v-model="formData.paymentRatio"
            :required="true"
            :is-editable
            :precision="2"
          />
          <span>%</span>
        </div>
      </UiFormRowCheckbox>

      <UiFormRowNumberField
        v-model="formData.siteData"
        :required="true"
        :is-editable
        label="サイト日"
        tooltip="サイト日を入力"
        placeholder="例: 30"
        class="border-b border-r"
      />

      <UiFormRowDate
        v-model="formData.paymentDate"
        :required="true"
        :is-editable
        label="支払期日"
        tooltip="支払期日を入力"
        placeholder="例: 2023/11/30"
        class="border-b border-r border-l"
      />

      <UiFormRowRadio
        v-model="formData.SBRelatedWork"
        :required="true"
        :is-editable
        label="SB関連工事"
        tooltip="SB関連工事を選択"
        :options="SB_RELATED_WORK_OPTIONS"
        class="border-b border-r"
      />

      <UiFormRowTextarea
        v-model="formData.remarks"
        class="col-span-2 border-b border-r border-l"
        label="備考"
        placeholder="例: 特記事項など"
        :rows="4"
        :maxlength="TEXT_AREA_MAX_LENGTH"
        :is-editable
      />
    </div>

    <div class="flex justify-center gap-10 my-10">
      <v-btn color="primaryDark" type="submit">登録</v-btn>
      <v-btn color="secondary" @click="emit('cancel')">キャンセル</v-btn>
    </div>
  </form>
</template>
