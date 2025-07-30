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
  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>

  <div class="mb-4">
    <ContainersTransactionsCsvImport />
  </div>

  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardOcrNotice />
  </div>
  <ContainersTransactionsCsvTable />
</template>
