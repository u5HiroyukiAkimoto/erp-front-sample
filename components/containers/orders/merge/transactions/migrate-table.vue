<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedSourceTransactions, selectedSourceTransactions } = storeToRefs(
  orderMergeTransactionStore
)
const { fetchSourceTransactionsData } = orderMergeTransactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const params = {
      'order-id': route.params.sourceOrderId,
    }
    await fetchSourceTransactionsData(params)
  } catch (err) {
    handleApiError(err, '入出金データの取得に失敗しました。')
  }
}
const loading = ref(false)
onMounted(async () => {
  loading.value = true
  await fetchTransactions()
  loading.value = false
})

const BASE_PER_PAGE = 25
</script>
<template>
  <UiOrdersMergeTable
    v-model="selectedSourceTransactions"
    :items="processedSourceTransactions"
    :per-page="BASE_PER_PAGE"
    :loading
    :show-select="true"
  />
</template>
