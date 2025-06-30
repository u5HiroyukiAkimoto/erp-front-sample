<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedSourceTransactions } = storeToRefs(orderMergeTransactionStore)
const { fetchSourceTransactionsData } = orderMergeTransactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const orderId = route.params.sourceOrderId as string
    const params = {
      'order-ids': [orderId, '12', '34'], // 配列として渡す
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
    :items="processedSourceTransactions"
    :per-page="BASE_PER_PAGE"
    :loading
  />
</template>
