<script setup lang="ts">
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

const { handleApiError } = useApiErrorHandling()

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)
const { fetchTransactionsData } = transactionStore

const route = useRoute()
const fetchTransactions = async () => {
  try {
    const params = {
      'order-ids': String(route.params.id),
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

const BASE_PER_PAGE = 25

const onClickRow = (item: {
  type: UiTransactionsTableItem['type']
  id: UiTransactionsTableItem['id']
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
  <UiTransactionsTable
    :items="processedTransactions"
    :per-page="BASE_PER_PAGE"
    :loading
    @click="onClickRow"
  />
</template>
