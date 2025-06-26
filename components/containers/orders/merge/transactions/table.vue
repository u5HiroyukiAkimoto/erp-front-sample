<script setup lang="ts">
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

const { handleApiError } = useApiErrorHandling()

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { processedTransactions, sourceOrderName } = storeToRefs(
  orderMergeTransactionStore
)
const { fetchSourceTransactionsData } = orderMergeTransactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const params = {
      'order-id': route.params.source_order_id,
    }
    await fetchSourceTransactionsData(params)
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

const BASE_PER_PAGE = 25

const onClickRow = (item: {
  type: TableItem['type']
  id: TableItem['id']
}) => {
  const typeEn = item.type === '入金' ? 'credit' : 'debit'
  // navigateToを使って別タブで開く
  navigateTo(`/transactions/${typeEn}/${item.id}`, {
    open: {
      target: '_blank',
    },
  })
}
</script>
<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          {{ sourceOrderName }}の詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <UiTransactionsTable
          :items="processedTransactions"
          :per-page="BASE_PER_PAGE"
          :loading
          @click="onClickRow"
        />
      </div>
    </v-card-item>
  </v-card>
</template>
