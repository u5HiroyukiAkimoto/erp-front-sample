<script setup lang="ts">
import type { SearchConditions } from './types/search'
import { useTransactionSearchQuery } from '@/composables/useTransactionSearchQuery' // useTransactionSearchQuery をインポート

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

const { buildQueryParams } = useTransactionSearchQuery()
// 検索実行関数
const onSearch = () => {
  const queryParams = buildQueryParams(searchConditions.value)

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
