<script setup lang="ts">
const breadcrumbs = [
  {
    title: 'Dashboard',
    to: 'breadcrumbs_dashboard',
  },
  {
    title: 'Link 1',
    to: 'breadcrumbs_link_1',
  },
  {
    title: 'Link 2',
    to: '/',
  },
]
</script>

<template>
  <div>
    <ContainersBreadcrumbs :items="breadcrumbs" icon="mdi-heart" />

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
      <ContainersTransactionsOcrNotice />
    </div>
  </div>
</template>
