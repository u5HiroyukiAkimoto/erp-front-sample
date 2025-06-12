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
  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <div class="mb-4">
    <ContainersOrdersSearch />
  </div>
  <div class="mb-4">
    <ContainersOrdersTable />
  </div>
</template>
