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
    <div class="mb-10">
      <UiBoxInfo bg-color="white">
        <template #header>
          <p>サンプル見出し アイコン無し</p>
        </template>
        <div class="flex justify-start items-center">
          内容が入ります内容が入ります内容が入ります内容が入ります内容が入ります
        </div>
      </UiBoxInfo>
    </div>

    <div class="mb-10">
      <UiBoxInfo bg-color="primary-light" is-tile>
        <template #header>
          <p class="text-black">サンプル見出し アイコン無し＋線無し</p>
        </template>
        <div class="flex justify-start items-center">
          内容が入ります内容が入ります内容が入ります内容が入ります内容が入ります
        </div>
      </UiBoxInfo>
    </div>
    <div class="mb-10">
      <ContainersCsvFileUpload />
    </div>
  </div>
</template>
