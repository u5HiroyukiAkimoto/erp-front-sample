<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)
const { fetchTransactionsData } = transactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const params = {
      'order-id': String(route.params.id),
    }
    await fetchTransactionsData(params)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}
const loading = ref(false)
onMounted(async () => {
  loading.value = true
  await fetchTransactions()
  loading.value = false
})

const perPage = 10
</script>
<template>
  <UiTransactionsTable :items="processedTransactions" :per-page :loading />
</template>
