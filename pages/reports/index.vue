<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
    },
  ],
})

const fetching = ref(false)
</script>

<template>
  <div>
    <!-- <h1>完成未成報告書一覧</h1> -->
    <!-- ここにコンテンツを追加 -->
    <div class="mb-4">
      <ContainersReportsSearch v-model="fetching" />
    </div>

    <div class="mb-4">
      <ContainersReportsTable :loading="fetching" />
    </div>
  </div>
</template>
