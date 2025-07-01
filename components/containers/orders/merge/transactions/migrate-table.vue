<script setup lang="ts">
import { useTableSort } from '@/composables/orders/use-table-sort'

const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedSourceTransactions, selectedSourceTransactions } = storeToRefs(
  orderMergeTransactionStore
)
const { fetchSourceTransactionsData } = orderMergeTransactionStore

const { sortedItems } = useTableSort(processedSourceTransactions)

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const orderId = route.params.sourceOrderId as string
    const params = {
      'order-ids': [orderId],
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
    :items="sortedItems"
    :per-page="BASE_PER_PAGE"
    :loading
    :show-select="true"
  />
</template>
