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
  <div class="mb-4">
    <ContainersTransactionsTable />
  </div>
  <div class="flex justify-end">
    <v-btn color="primaryDark" text="CSVダウンロード">
      <template #prepend>
        <v-icon icon="mdi-download" color="white" />
      </template>
    </v-btn>
  </div>
</template>
