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
    <div>ダッシュボード</div>

    <div class="mb-10">
      <UiButtonPrimary text="ボタン 通常" href="/" />
    </div>

    <div class="mb-10">
      <UiButtonPrimary text="別タブボタン 通常" href="/" is-target-blank />
    </div>
    <div class="mb-10">
      <ContainersTransactionsOcrNotice />
    </div>
    <div class="mb-10">
      <ContainersCsvFileUpload />
    </div>
  </div>
</template>
