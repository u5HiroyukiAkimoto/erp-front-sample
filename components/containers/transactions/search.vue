<script setup lang="ts">
import dayjs from 'dayjs'
import type { SearchConditions } from './types/search'

const searchConditions = ref<SearchConditions>({
  tab: 'all',
  branchName: '',
  department: '',
  projectName: '',
  siteId: '',
  orderId: '',
  orderName: '',
  workName: '',
  customerName: '',
  dueDate: '',
  categoryName: '',
  isSbRelated: '',
  debitsDate: '',
  amountMin: '',
  amountMax: '',
  invoiceType: '',
  remarks: '',
})

// 検索実行関数
const onSearch = () => {
  const baseData = {
    tab: searchConditions.value.tab,
    branchName: searchConditions.value.branchName,
    department: searchConditions.value.department,
    projectName: searchConditions.value.projectName,
    siteId: searchConditions.value.siteId,
    orderId: searchConditions.value.orderId,
    workName: searchConditions.value.workName,
    categoryName: searchConditions.value.categoryName,
    dueDate: searchConditions.value.dueDate,
    isSbRelated: searchConditions.value.isSbRelated,
    amountRange: [
      searchConditions.value.amountMin,
      searchConditions.value.amountMax,
    ],
    remarks: searchConditions.value.remarks,
  }

  let tabSpecificData = {}

  if (searchConditions.value.tab === 'credit') {
    tabSpecificData = {
      customerName: searchConditions.value.customerName,
    }
  } else if (searchConditions.value.tab === 'debits') {
    tabSpecificData = {
      orderName: searchConditions.value.orderName,
      debitsDate: searchConditions.value.debitsDate,
      invoiceType: searchConditions.value.invoiceType,
    }
  }

  const searchData = {
    ...baseData,
    ...tabSpecificData,
  }

  // 値があるものだけ抽出してクエリパラメータに変換
  const filtered = Object.fromEntries(
    Object.entries(searchData).filter(([, value]) => {
      if (Array.isArray(value)) {
        return value.some(
          (item) => item !== '' && item !== null && item !== undefined
        )
      }
      return value !== '' && value !== null && value !== undefined
    })
  )

  const queryParams = new URLSearchParams(
    Object.entries(filtered).reduce((acc, [key, value]) => {
      if (Array.isArray(value)) {
        // amountRange の場合は amountMin と amountMax に分割
        if (key === 'amountRange') {
          if (value[0] !== '' && value[0] !== null && value[0] !== undefined) {
            acc.amountMin = String(value[0])
          }
          if (value[1] !== '' && value[1] !== null && value[1] !== undefined) {
            acc.amountMax = String(value[1])
          }
        } else {
          // 配列の場合はカンマ区切りの文字列に変換
          acc[key] = value.join(',')
        }
      } else if (value instanceof Date) {
        // Date型の場合、YYYY-MM-DD に変換
        acc[key] = dayjs(value).format('YYYY-MM-DD')
      } else {
        acc[key] = String(value)
      }
      return acc
    }, {} as Record<string, string>)
  ).toString()

  const router = useRouter()
  router.push(`/transactions?${queryParams}`)
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <v-tabs
          v-model="searchConditions.tab"
          color="primaryDark"
          background-color="white"
          class="rounded-lg shadow-sm"
        >
          <v-tab :value="'all'">入出金情報</v-tab>
          <v-tab :value="'credit'">入金情報</v-tab>
          <v-tab :value="'debits'">出金情報</v-tab>
        </v-tabs>
      </div>
    </div>

    <UiTransactionsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
