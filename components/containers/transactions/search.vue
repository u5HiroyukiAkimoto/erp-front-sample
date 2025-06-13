<script setup lang="ts">
import { useTransactionSearchQuery } from '~/composables/transactions/use-search-query'
import type { SearchConditions } from '@/components/containers/transactions/types/search'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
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

const router = useRouter()

onMounted(() => {
  // 初期化時にURLのクエリパラメータから検索条件を設定
  const query = router.currentRoute.value.query as Record<string, string>
  for (const key in searchConditions.value) {
    if (
      Object.prototype.hasOwnProperty.call(searchConditions.value, key) &&
      query[key] !== undefined
    ) {
      const value = query[key] || ''
      const searchKey = key as keyof SearchConditions
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(searchConditions.value[searchKey] as any) = value
    }
  }
})
const transactionStore = useTransactionStore()
const { fetchTransactionsFromSearch } = transactionStore
const { buildQueryParams } = useTransactionSearchQuery()
const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const reFetchTransactionsList = async () => {
  try {
    fetching.value = true
    await fetchTransactionsFromSearch(searchConditions.value)
  } catch (error) {
    handleApiError(error, '入出金データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const queryParams = buildQueryParams(searchConditions.value)
  router.push(`/transactions?${queryParams}`)
  await reFetchTransactionsList()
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
