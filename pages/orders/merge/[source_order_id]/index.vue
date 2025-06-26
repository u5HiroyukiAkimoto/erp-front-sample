<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '原価付替',
      to: '/orders/merge',
    },
    {
      title: '取り込み先選択',
    },
  ],
})

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrderName } = storeToRefs(orderMergeTransactionStore)
</script>
<template>
  <div class="mb-4">
    <v-card class="mb-4">
      <v-card-item>
        <v-card-title class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            {{ sourceOrderName }}の詳細
          </span>
        </v-card-title>

        <div class="mb-4">
          <ContainersOrdersMergeTransactionsTable />
        </div>
      </v-card-item>
    </v-card>
  </div>
</template>
