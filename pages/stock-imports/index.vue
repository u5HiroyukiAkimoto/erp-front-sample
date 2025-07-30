<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ取り込み',
      to: '/stock-imports',
    },
  ],
})

// const fetching = ref(false)
</script>
<template>
  <div class="mb-4">
    <ContainersStockImportsImport />
  </div>

  <ContainersStockImportsTable />
</template>
