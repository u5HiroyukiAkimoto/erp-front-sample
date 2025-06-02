<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
  ],
})
</script>

<template>
  <UiTransactionsEachNewcreateButton />

  <div class="mb-4">
    <ContainersTransactionsSearch />
  </div>
  <div class="mb-10">
    <ContainersTransactionsTable />
  </div>
  <ContainersTransactionsCsvDownload />
</template>
