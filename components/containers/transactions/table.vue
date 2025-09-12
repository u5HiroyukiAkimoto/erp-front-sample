<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactions'
import type { TransactionsTableItem } from '~/components/containers/transactions/types/table'

type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (item: {
  type: TransactionsTableItem['type']
  id: TransactionsTableItem['id']
}) => {
  const typeEn = item.type === '入金' ? 'credit' : 'debit'
  router.push(`/transactions/${typeEn}/${item.id}`)
}
</script>

<template>
  <UiTransactionsTable
    :items="processedTransactions"
    :per-page="BASE_PER_PAGE"
    :loading
    @click:row="onClickRow"
  />
</template>
