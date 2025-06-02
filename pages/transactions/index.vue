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
  <div class="mb-4">
    <ContainersTransactionsSearch />
  </div>
  <ContainersTransactionsTable />
</template>
