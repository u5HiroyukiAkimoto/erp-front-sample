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
const { fetchTransactions, reFetchTransactions } = transactionStore
const { handleApiError } = useApiErrorHandling()

const route = useRoute()

const fetching = ref(false)

const handleSearchSubmit = async () => {
  const query = route.query as LocationQuery
  try {
    fetching.value = true
    const tab = (query.tab as Tabs) || 'all'
    // reFetchTransactions を呼び出す
    await reFetchTransactions(query, tab)
  } catch (error) {
    handleApiError(error, '入出金データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const fetchInitialTransactions = async () => {
  const route = useRoute()
  const query = route.query as LocationQuery
  try {
    fetching.value = true
    await fetchTransactions(query)
  } catch (error) {
    handleApiError(error, '入出金データの初期取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

onMounted(async () => {
  await fetchInitialTransactions()
})
</script>

<template>
  <div class="flex items-center mb-4">
    <v-icon class="mr-2" color="primary">mdi-cash-multiple</v-icon>
    <h1 class="text-2xl font-bold">入出金管理</h1>
  </div>

  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div class="mb-4">
    <ContainersTransactionsSearch @submit="handleSearchSubmit" />
  </div>
  <div class="mb-4">
    <ContainersTransactionsTable :loading="fetching" />
  </div>
  <div class="flex justify-end">
    <v-btn color="primaryDark" text="CSVダウンロード">
      <template #prepend>
        <v-icon icon="mdi-download" color="white" />
      </template>
    </v-btn>
  </div>
</template>
