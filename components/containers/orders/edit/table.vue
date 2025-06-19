<script setup lang="ts">
import { useTransactionStore } from '@/stores/transactions'

type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const transactionStore = useTransactionStore()
const { processedTransactions } = storeToRefs(transactionStore)

const perPage = 10
</script>
<template>
  <UiTransactionsTable :items="processedTransactions" :per-page :loading />
</template>
