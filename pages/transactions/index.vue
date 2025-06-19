<script setup lang="ts">
import type { Tabs } from '@/components/containers/transactions/types/search'
import type { LocationQuery } from 'vue-router'

definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
  ],
})

const transactionStore = useTransactionStore()
const { fetchTransactions } = transactionStore
const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const router = useRouter()
const fetching = ref(false)

const currentTab = computed<Tabs>({
  get: () => (route.query.type as Tabs) || 'all',
  set: (newTab) => {
    router.push({ query: { ...route.query, type: newTab } })
  },
})

const fetchTransactionsList = async () => {
  const query = route.query as LocationQuery
  try {
    fetching.value = true
    await fetchTransactions(query, currentTab.value)
  } catch (error) {
    handleApiError(error, '入出金データの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

watch(currentTab, fetchTransactionsList)

onMounted(async () => {
  await fetchTransactionsList()
})
</script>

<template>
  <div class="flex items-center mb-4">
    <v-icon class="mr-2" color="primary-dark">mdi-currency-jpy</v-icon>
    <h1 class="text-2xl font-bold">入出金管理</h1>
  </div>

  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div class="mb-4">
    <ContainersTransactionsSearch
      v-model:fetching="fetching"
      v-model:tab="currentTab"
    />
  </div>
  <div class="mb-4">
    <ContainersTransactionsTable :loading="fetching" />
  </div>

  <div class="mb-4">
    <ContainersTransactionsResult :search-result-type="currentTab" />
  </div>

  <div class="flex justify-end">
    <v-btn color="primaryDark" text="CSVダウンロード">
      <template #prepend>
        <v-icon icon="mdi-download" color="white" />
      </template>
    </v-btn>
  </div>
</template>
