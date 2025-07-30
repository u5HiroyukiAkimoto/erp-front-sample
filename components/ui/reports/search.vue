<script setup lang="ts">
// import {
//   IS_SB_RELATED_TYPE_OPTIONS,
//   PAYMENT_METHOD_OPTIONS,
// } from '@/constants/transactions/search'
// import { CONSTRUCTION_STATUS_OPTIONS } from '@/constants/orders'
import type { SearchConditions } from '@/components/containers/reports/types/search'

// type Items = {
//   value: number
//   title: string
// }

// type Props = {
//   orders: Items[]
//   suppliers: Items[]
//   departmentOptions: Items[]
// }

// const props = withDefaults(defineProps<Props>(), {
//   orders: () => [],
//   suppliers: () => [],
//   departmentOptions: () => [],
// })

const targetYearList = ref<string[]>([])
onMounted(() => {
  const now = new Date()
  const currentYear = now.getFullYear()
  for (let i = 0; i < 3; i++) {
    targetYearList.value.push(String(currentYear - i))
  }
  // console.log('targetYearList', targetYearList)
  // watch(
  //   () => searchConditions.value.targetYear,
  //   () => {
  //     returnSelectMonth()
  //   }
  // )
})

const targetMonthList: string[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
]

const searchConditions = defineModel<SearchConditions>({
  default: {
    targetYear: '2025',
    targetMonth: '6',
    code: '',
    siteId: '',
    type: 'all',
  },
})

// const constructionStatusOptions = computed(() => [
//   { label: '全て', value: '' },
//   ...CONSTRUCTION_STATUS_OPTIONS,
// ])

const typeList = [
  { label: '全て', value: 'all' },
  { label: '未成', value: 'unfinished' },
  { label: '完成', value: 'finished' },
]

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  searchConditions.value.siteId = ''
  searchConditions.value.code = ''
  searchConditions.value.targetYear = ''
  searchConditions.value.targetMonth = ''
  searchConditions.value.type = 'all'
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 対象年月 -->
      <v-col cols="12" md="6">
        <v-row dense>
          <v-col cols="6">
            <UiFormTargetYearMonth
              v-model="searchConditions.targetYear"
              :items="targetYearList"
              label="対象年月"
              type="year"
              tooltip="対象の年月を選択してください"
              placeholder=""
            />
          </v-col>
          <v-col cols="6">
            <UiFormTargetYearMonth
              v-model="searchConditions.targetMonth"
              :items="targetMonthList"
              label="&nbsp;"
              type="month"
              placeholder=""
            />
          </v-col>
        </v-row>
      </v-col>

      <!-- プロジェクト名 -->
      <!-- <v-col cols="12" md="7">
        <UiFormTextField
          v-model="searchConditions.projectName"
          label="プロジェクト名"
          tooltip="プロジェクト名を入力してください"
          placeholder="プロジェクト名を入力"
        />
      </v-col> -->

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="6">
        <UiFormTextField
          v-model="searchConditions.code"
          label="オーダーID/物件ID"
          tooltip="オーダーIDまたは物件IDを入力してください"
          placeholder="オーダーIDまたは物件IDを入力"
        />
      </v-col>

      <!-- サイトID -->
      <v-col cols="12" md="6">
        <UiFormTextField
          v-model="searchConditions.siteId"
          label="サイトID"
          tooltip="サイトIDを入力してください"
          placeholder="サイトIDを入力"
        />
      </v-col>

      <!-- 取引先 -->
      <!-- <v-col cols="12" md="5">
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
      </v-col> -->

      <!-- 工事名 -->
      <!-- <v-col cols="12" md="7">
        <UiFormTextField
          v-model="searchConditions.orderName"
          label="工事名"
          tooltip="工事名を入力してください"
          placeholder="工事名を入力"
        />
      </v-col> -->

      <!-- 金額（税別） -->
      <!-- <v-col cols="12" md="5">
        <UiFormAmountRange
          v-model:min-value="searchConditions.amountMin"
          v-model:max-value="searchConditions.amountMax"
          label="金額（税別）"
          tooltip="金額範囲を入力してください"
        />
      </v-col> -->

      <!-- 入金予定日 -->
      <!-- :required="isExpectedCreditDateApplicable"
      :disabled="!isExpectedCreditDateApplicable" -->
      <!-- <v-col cols="12" md="2">
        <UiReportsDate
          v-model="searchConditions.expectedCreditDate"
          label="入金予定日"
          tooltip="入金予定日を入力"
          placeholder="例: 2023/11/30"
        />
      </v-col> -->

      <!-- 完成/未成の種別 -->
      <v-col cols="12" md="2">
        <UiFormSelect
          v-model="searchConditions.type"
          label="完成/未成の種別"
          tooltip="完成/未成の種別を選択してください"
          :items="typeList"
          placeholder="完成/未成の種別を選択"
        />
      </v-col>

      <!-- 備考 -->
      <!-- <v-col cols="12">
        <UiFormTextField
          v-model="searchConditions.remarks"
          label="備考"
          tooltip="備考を入力してください"
          placeholder="備考を入力"
        />
      </v-col> -->
    </v-row>

    <v-col class="flex justify-center">
      <v-btn color="grey-lighten-1" width="120" @click="resetForm">
        リセット
      </v-btn>
      <v-btn color="primaryDark" width="120" type="submit" class="ml-4">
        検索
      </v-btn>
    </v-col>
  </v-form>
</template>
