<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
  ],
})
</script>
<template>
  <div class="flex items-center mb-4">
    <v-icon class="mr-2" color="primary"
      >mdi-order-bool-descending-variant</v-icon
    >
    <h1 class="text-2xl font-bold">オーダーID管理</h1>
  </div>

  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/orders/new">
      個別登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
    <v-btn color="primaryDark" to="/orders/csv">
      CSV新規登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersOrdersSearch />
  </div>
  <div class="mb-4">
    <ContainersOrdersTable />
  </div>
</template>
