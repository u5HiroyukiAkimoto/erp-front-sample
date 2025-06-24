<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/transactions/types/search'

type Items = {
  value: number
  title: string
}

type Props = {
  orders: Items[]
  suppliers: Items[]
}

withDefaults(defineProps<Props>(), {
  orders: () => [],
  suppliers: () => [],
})

const departmentOptions = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '営業部',
    value: '営業部',
  },
  {
    label: '技術部',
    value: '技術部',
  },
  {
    label: '管理部',
    value: '管理部',
  },
  {
    label: '総務部',
    value: '総務部',
  },
]
const invoiceTypeOptions = [
  {
    label: '全て',
    value: '',
  },
  {
    label: '着手金',
    value: '着手金',
  },
  {
    label: '中間金',
    value: '中間金',
  },
  {
    label: '完成',
    value: '完成',
  },
]
const isSbRelatedTypeOptions = [
  {
    label: '全て',
    value: null,
  },
  {
    label: 'SB関連工事',
    value: true,
  },
  {
    label: 'SB非関連工事',
    value: false,
  },
]

// FIXME: プロパティ名をAPIのパラメータベースに統一する
const searchConditions = defineModel<SearchConditions>({
  default: {
    tab: 'all',
    branchName: '',
    departmentId: null,
    projectName: '',
    siteCode: '',
    orderId: null,
    orderName: '',
    supplierId: null,
    recordingStart: '',
    recordingEnd: '',
    startDate: '',
    endDate: '',
    categoryName: '',
    isSbRelated: null,
    debitsDate: '',
    amountMin: null,
    amountMax: null,
    paymentMethod: null,
    remarks: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.branchName = ''
  searchConditions.value.departmentId = null
  searchConditions.value.projectName = ''
  searchConditions.value.siteCode = ''
  searchConditions.value.orderId = null
  searchConditions.value.orderName = ''
  searchConditions.value.supplierId = null
  searchConditions.value.recordingStart = ''
  searchConditions.value.recordingEnd = ''
  searchConditions.value.startDate = ''
  searchConditions.value.endDate = ''
  searchConditions.value.categoryName = ''
  searchConditions.value.isSbRelated = null
  searchConditions.value.debitsDate = ''
  searchConditions.value.amountMin = null
  searchConditions.value.amountMax = null
  searchConditions.value.paymentMethod = null
  searchConditions.value.remarks = ''
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 支社名/支店名 -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.branchName"
          label="支社名/支店名"
          tooltip="支社名または支店名を入力してください"
          placeholder="支社名または支店名を入力"
        />
      </v-col>

      <!-- 部門名/部門略称 -->
      <v-col cols="12" md="2">
        <UiFormSelect
          v-model="searchConditions.departmentId"
          label="部門名/部門略称"
          tooltip="部門名または部門略称を選択してください"
          :items="departmentOptions"
          placeholder="部門を選択"
        />
      </v-col>

      <!-- プロジェクト名 -->
      <v-col cols="12" md="5">
        <UiFormTextField
          v-model="searchConditions.projectName"
          label="プロジェクト名"
          tooltip="プロジェクト名を入力してください"
          placeholder="プロジェクト名を入力"
        />
      </v-col>

      <!-- サイトID -->
      <v-col cols="12" md="3">
        <UiFormTextField
          v-model="searchConditions.siteCode"
          label="サイトID"
          tooltip="サイトIDを入力してください"
          placeholder="サイトIDを入力"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="3">
        <UiFormAutocomplete
          v-model="searchConditions.orderId"
          :items="orders"
          label="オーダーID/物件ID"
          tooltip="オーダーIDまたは物件IDを選択してください"
          placeholder="オーダーを選択してください"
        />
      </v-col>

      <!-- 取引先 -->
      <v-col cols="12" md="3">
        <UiFormAutocomplete
          v-model="searchConditions.supplierId"
          :items="suppliers"
          :label="searchConditions.tab === 'credits' ? '顧客' : '取引先'"
          :tooltip="
            searchConditions.tab === 'credits'
              ? '顧客を選択してください'
              : '取引先を選択してください'
          "
          :placeholder="
            searchConditions.tab === 'credits'
              ? '顧客を選択してください'
              : '取引先を選択してください'
          "
        />
      </v-col>

      <!-- 工事名 -->
      <v-col cols="12" md="3">
        <UiFormTextField
          v-model="searchConditions.orderName"
          label="工事名"
          tooltip="工事名を入力してください"
          placeholder="工事名を入力"
        />
      </v-col>

      <!-- 科目名 -->
      <v-col cols="12" md="3">
        <UiFormTextField
          v-model="searchConditions.categoryName"
          label="科目名"
          tooltip="科目名を入力してください"
          placeholder="科目名を入力"
        />
      </v-col>

      <!-- 作成日 -->
      <v-col cols="12" md="3">
        <UiFormDateRange
          v-model:start="searchConditions.startDate"
          v-model:end="searchConditions.endDate"
          label="作成日"
          tooltip="作成日を選択してください"
        />
      </v-col>

      <!-- 計上月 -->
      <v-col cols="12" md="3">
        <UiFormMonth
          v-model="searchConditions.recordingStart"
          label="計上月"
          tooltip="計上月を選択してください"
        />
      </v-col>

      <!-- SB関連工事か否か -->
      <v-col cols="12" md="3">
        <UiFormSelect
          v-model="searchConditions.isSbRelated"
          label="SB関連工事か否か"
          tooltip="SB関連工事か否かを選択してください"
          :items="isSbRelatedTypeOptions"
          placeholder="SB関連工事か否かを選択"
        />
      </v-col>

      <!-- 金額範囲 -->
      <v-col cols="12" md="4">
        <UiFormAmountRange
          v-model:min-value="searchConditions.amountMin"
          v-model:max-value="searchConditions.amountMax"
          label="金額範囲"
          tooltip="金額範囲を入力してください"
        />
      </v-col>

      <!-- 枝番号 -->
      <template v-if="searchConditions.tab !== 'debits'">
        <v-col cols="12" md="3">
          <UiFormTextField
            v-model="searchConditions.branchName"
            label="枝番号"
            tooltip="枝番号を入力してください"
            placeholder="枝番号を入力"
          />
        </v-col>
      </template>

      <!-- 支払先名 -->
      <template v-if="searchConditions.tab === 'debits'">
        <!-- 支払予定日 -->
        <v-col cols="12" md="2">
          <UiFormDate
            v-model="searchConditions.debitsDate"
            label="支払予定日"
            tooltip="支払予定日を選択してください"
            placeholder="支払予定日を選択"
          />
        </v-col>

        <!-- 支払方法 -->
        <v-col cols="12" md="3">
          <UiFormSelect
            v-model="searchConditions.paymentMethod"
            label="支払方法"
            tooltip="支払方法を選択してください"
            :items="invoiceTypeOptions"
            placeholder="支払方法を選択"
          />
        </v-col>
      </template>

      <!-- 備考 -->
      <v-col cols="12">
        <UiFormTextField
          v-model="searchConditions.remarks"
          label="備考"
          tooltip="備考を入力してください"
          rows="2"
          placeholder="備考を入力"
        />
      </v-col>
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="grey-lighten-1" size="large" width="120" @click="resetForm">
        リセット
      </v-btn>
      <v-btn
        color="primaryDark"
        size="large"
        width="120"
        type="submit"
        class="ml-4"
      >
        検索
      </v-btn>
    </v-col>
  </v-form>
</template>
