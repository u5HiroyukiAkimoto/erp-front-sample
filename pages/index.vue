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
  <div class="mt-10">
    <div>ダッシュボード</div>
  </div>
</template>
