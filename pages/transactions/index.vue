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
  <UiTransactionsEachNewcreateButtons />

  <div class="mb-4">
    <ContainersTransactionsSearch />
  </div>
  <div class="mb-10">
    <ContainersTransactionsTable />
  </div>
  <div class="px-10">
    <ContainersTransactionsCsvDownload />
  </div>
</template>
