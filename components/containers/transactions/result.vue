<script lang="ts" setup>
import type { Tabs } from '@/components/containers/transactions/types/search'

interface Props {
  searchResultType: Tabs
}

const props = defineProps<Props>()

const transactionStore = useTransactionStore()
const { creditTotals, debitTotals } = storeToRefs(transactionStore)
</script>

<template>
  <UiTransactionsResult
    :search-result-type="props.searchResultType"
    :credit-total="creditTotals"
    :debit-total="debitTotals"
  />
</template>
