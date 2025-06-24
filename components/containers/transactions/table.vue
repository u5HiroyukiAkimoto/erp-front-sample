<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactions'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)

const perPage = 5

const router = useRouter()
const onClickRow = (item: {
  type: UiTransactionsTableItem['type']
  id: UiTransactionsTableItem['id']
}) => {
  const typeEn = item.type === '入金' ? 'credit' : 'debit'
  router.push(`/transactions/${typeEn}/${item.id}`)
}
</script>

<template>
  <UiTransactionsTable
    :items="processedTransactions"
    :per-page
    :loading
    @click="onClickRow"
  />
</template>
