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

  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>

  <div class="mb-4">
    <ContainersTransactionsCsvImport />
  </div>

  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>
  <ContainersTransactionsCsvTable />
</template>
