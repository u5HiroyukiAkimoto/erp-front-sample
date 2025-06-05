<script setup lang="ts">
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

const transactionsCsvStore = useTransactionsCsvStore()
const { items } = storeToRefs(transactionsCsvStore)

const perPage = 5
const loading = ref(false)

const onClickRow = (item: UiTransactionsTableItem) => {
  console.log(item)
}
</script>

<template>
  <UiTransactionsTable :items :per-page :loading @click="onClickRow" />
</template>
