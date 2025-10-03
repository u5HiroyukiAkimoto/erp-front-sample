<script setup lang="ts">
import { initialSupplierFormData } from '@/stores/suppliers/edit'
import type { SupplierFormData } from '@/stores/suppliers/types'
import {
  MUTUAl_AID_CATEGORY_OPTIONS,
  SUPPLIER_TYPE_OPTIONS,
  BANK_ACCOUNT_OPTIONS,
} from '~/constants/suppliers/form'

const formData = defineModel<SupplierFormData>({
  default: {
    ...initialSupplierFormData,
  },
})

const emit = defineEmits(['submit', 'cancel', 'delete'])

const route = useRoute()
const isNewPage = computed(() => route.name === 'masters-suppliers-new')

const handleSubmit = () => {
  emit('submit')
}

const TEXT_AREA_MAX_LENGTH = 512

// 銀行・口座フィールドの必須条件
const isSupplierTypeDebit = computed(
  () => formData.value.supplierTypeId === 2 // 支払の場合
)
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="flex-col lg:grid lg:grid-cols-2">
      <UiFormRowNumberField
        v-model="formData.code"
        :required="true"
        label="取引先ID"
        tooltip="取引先IDを入力"
        placeholder="例: 123"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.name"
        :required="true"
        label="取引先名"
        tooltip="取引先名を入力"
        placeholder="例: 取引先名1"
        class="lg:border-r border-t"
      />
      <UiFormRowRadio
        v-model="formData.supplierTypeId"
        :required="true"
        label="取引先種別"
        tooltip="取引先種別を選択"
        :options="SUPPLIER_TYPE_OPTIONS"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.jdlRegisteredName"
        :required="true"
        label="JDL取引先名"
        tooltip="JDL取引先名を入力"
        placeholder="例: JDL取引先名XXX"
        class="lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.bankName"
        :required="isSupplierTypeDebit"
        label="銀行名"
        tooltip="銀行名を入力"
        placeholder="例: 銀行名XXX"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.bankCode"
        :required="isSupplierTypeDebit"
        label="金融機関コード"
        tooltip="金融機関コードを入力"
        placeholder="例: 金融機関コードXXX"
        class="lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.branchName"
        :required="isSupplierTypeDebit"
        label="支店名"
        tooltip="支店名を入力"
        placeholder="例: 支店名XXX"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.branchCode"
        :required="isSupplierTypeDebit"
        label="支店コード"
        tooltip="支店コードを入力"
        placeholder="例: 支店コードXXX"
        class="lg:border-r border-t"
      />
      <UiFormRowRadio
        v-model="formData.accountType"
        :required="isSupplierTypeDebit"
        label="口座種別"
        tooltip="口座種別を入力"
        :options="BANK_ACCOUNT_OPTIONS"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.accountNumber"
        :required="isSupplierTypeDebit"
        label="口座番号"
        tooltip="口座番号を入力"
        placeholder="例: 口座番号XXX"
        class="lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.accountHolderKana"
        :required="isSupplierTypeDebit"
        label="口座名義"
        tooltip="口座名義を入力"
        placeholder="例: 口座名義XXX"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.phoneNumber"
        label="電話番号"
        tooltip="電話番号を入力"
        placeholder="例: 電話番号XXX"
        class="lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.address"
        label="所在地"
        tooltip="所在地を入力"
        placeholder="例: 所在地XXX"
        class="lg:border-l lg:border-r border-t"
      />
      <UiFormRowTextField
        v-model="formData.qualifiedBusinessNumber"
        label="適格事業者コード"
        tooltip="適格事業者コードを入力"
        placeholder="例: 適格事業者コードXXX"
        class="lg:border-r border-t"
      />
      <UiFormRowNumberField
        v-model="formData.monthlyDebitDay"
        :required="true"
        label="毎月支払期限日"
        tooltip="毎月支払期限日を入力"
        placeholder="0"
        class="lg:border-l lg:border-r border-t"
        append-text="日"
      />
      <UiFormRowRadio
        v-model="formData.hasMutualAid"
        :required="true"
        label="互助会参加有無"
        tooltip="互助会参加有無を選択"
        :options="MUTUAl_AID_CATEGORY_OPTIONS"
        class="lg:border-r border-t"
      />

      <UiFormRowTextarea
        v-model="formData.remarks"
        :rows="4"
        :maxlength="TEXT_AREA_MAX_LENGTH"
        label="備考"
        tooltip="備考を入力"
        class="lg:col-span-2 border-t border-b lg:border-r lg:border-l"
      />
      <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
        <v-btn v-if="isNewPage" color="gray" @click="emit('cancel')"
          >キャンセル</v-btn
        >
        <v-btn v-else color="error" @click="emit('delete')"> 削除 </v-btn>

        <v-btn color="primaryDark" type="submit">
          {{ isNewPage ? '登録' : '更新' }}
        </v-btn>
      </div>
    </div>
  </form>
</template>
