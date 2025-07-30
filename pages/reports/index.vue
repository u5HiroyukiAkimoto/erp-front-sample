<script setup lang="ts">
import type { Tabs } from '@/components/containers/transactions/types/search'
import type { LocationQuery } from 'vue-router'

definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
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
  <div>
    <!-- <h1>完成未成報告書一覧</h1> -->
    <!-- ここにコンテンツを追加 -->
    <div class="mb-4">
      <ContainersReportsSearch v-model="fetching" />
    </div>

    <div class="mb-4">
      <ContainersReportsTable :loading="fetching" />
    </div>
  </div>
</template>
