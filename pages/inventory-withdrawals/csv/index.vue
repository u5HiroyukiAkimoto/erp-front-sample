<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ管理',
      to: '/inventory-withdrawals',
    },
    {
      title: '在庫データ取り込み',
      to: '/inventory-withdrawals/csv',
    },
  ],
})
</script>
<template>
  <div class="mb-4">
    <v-alert
      text="当月分の在庫データを取り込むことができます"
      type="warning"
      variant="tonal"
    />
  </div>

  <div class="mb-4">
    <UiInventoryWithdrawalsCsvTemplateDownload />
  </div>

  <div class="mb-4">
    <ContainersInventoryWithdrawalsCsvImport />
  </div>
</template>
