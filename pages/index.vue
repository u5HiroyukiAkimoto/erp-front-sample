<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-account-box',
  breadcrumbs: [
    {
      title: 'ホーム',
      to: 'breadcrumbs_dashboard',
    },
    {
      title: 'リンク1',
      to: 'breadcrumbs_link_1',
    },
    {
      title: 'リンク2',
      to: '/',
    },
  ],
})
</script>

<template>
  <div>
    <div class="mb-10">ダッシュボード</div>

    <div class="mb-10">
      <ContainersTransactionsOcrNotice />
    </div>
  </div>
</template>
