<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ管理',
      to: '/stock-imports',
    },
    {
      title: '在庫データ取り込み',
      to: '/stock-imports/csv',
    },
  ],
})

// const fetching = ref(false)
</script>
<template>
  <div class="mb-4">
    <ContainersStockImportsCsvImport />
  </div>
</template>
