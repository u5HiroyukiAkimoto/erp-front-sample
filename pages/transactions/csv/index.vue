<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: 'CSVインポート',
    },
  ],
})
</script>

<template>
  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div class="mb-4">
    <ContainersTransactionsCsvImport />
  </div>
  <ContainersTransactionsCsvTable />
</template>
