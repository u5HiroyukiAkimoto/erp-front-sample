<script setup lang="ts">
import { useTableSort } from '@/composables/orders/use-table-sort'

const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedTargetTransactions } = storeToRefs(orderMergeTransactionStore)
const { fetchTargetTransactionsData } = orderMergeTransactionStore

const { sortedItems } = useTableSort(processedTargetTransactions)

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const orderId = route.params.targetOrderId as string
    const params = {
      'order-ids': [orderId],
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
  <UiOrdersMergeTable :items="sortedItems" :per-page="BASE_PER_PAGE" :loading />
</template>
