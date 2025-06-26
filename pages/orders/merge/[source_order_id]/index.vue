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
</script>
<template>
  <div class="mb-4">
    <ContainersOrdersMergeTransactionsTable />
  </div>
</template>
