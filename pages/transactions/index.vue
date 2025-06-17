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

const creditStore = useCreditStore()
const { resetForm: resetCreditForm } = creditStore
const debitStore = useDebitStore()
const { resetForm: resetDebitForm } = debitStore

const route = useRoute()
const fetching = ref(false)
const fetchTransactionsList = async () => {
  const query = route.query as LocationQuery
  try {
    fetching.value = true
    const tab = (query.tab as Tabs) || 'all'
    await fetchTransactions(query, tab)
  } catch (error) {
    handleApiError(error, '入出金データの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

onMounted(async () => {
  resetCreditForm()
  resetDebitForm()
  await fetchTransactionsList()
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
    <ContainersTransactionsSearch v-model="fetching" />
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
