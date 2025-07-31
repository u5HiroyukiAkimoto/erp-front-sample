<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ管理',
      to: '/stock-imports',
    },
  ],
})

const fetching = ref(false)
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/stock-imports/csv">
      CSVデータ登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersTransactionsSearch v-model="fetching" />
  </div>

  <div class="mb-4">
    <ContainersStockImportsTable :fetching="fetching" />
  </div>
</template>
