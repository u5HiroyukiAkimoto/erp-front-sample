<script setup lang="ts">
import type {
  TransactionCreditFormData,
  TransactionDebitFormData,
} from '@/components/containers/transactions/types'
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

const transactionsCsvStore = useTransactionsCsvStore()
const { items } = storeToRefs(transactionsCsvStore)

const perPage = 5
const loading = ref(false)
const isModalOpen = ref(false)

const isCredit = ref(true)
const creditData = ref<TransactionCreditFormData | null>(null)
const debitData = ref<TransactionDebitFormData | null>(null)
const onClickRow = (item: UiTransactionsTableItem) => {
  console.log(item)
  isModalOpen.value = true
}
</script>

<template>
  <UiTransactionsTable :items :per-page :loading @click="onClickRow" />
  <template v-if="isCredit">
    <UiTransactionsCreditCsvModal
      v-model:is-open="isModalOpen"
      :open-data="creditData"
    />
  </template>
  <template v-else>
    <UiTransactionsDebitCsvModal
      v-model:is-open="isModalOpen"
      :open-data="debitData"
    />
  </template>
</template>
