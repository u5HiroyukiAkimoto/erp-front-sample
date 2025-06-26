<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedTargetTransactions } = storeToRefs(orderMergeTransactionStore)
const { fetchTargetTransactionsData } = orderMergeTransactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const params = {
      'order-id': route.params.target_order_id,
    }
    await fetchTargetTransactionsData(params)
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
    :items="processedTargetTransactions"
    :per-page="BASE_PER_PAGE"
    :loading
  />
</template>
