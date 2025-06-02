<script setup lang="ts">
definePageMeta({
  breadcrumbs: [
    {
      title: 'ダッシュボード',
      to: '/',
    },
  ],
})
</script>

<template>
  <div>
    <div class="mb-10">
      <UiCardOcrNotice />
    </div>
    <div class="mb-10">
      <UiCardInfo bg-color="white">
        <template #header>
          <p>サンプル見出し アイコン無し</p>
        </template>
        <div class="flex justify-start items-center">
          内容が入ります内容が入ります内容が入ります内容が入ります内容が入ります
        </div>
      </UiCardInfo>
    </div>

    <div class="mb-10">
      <UiCardInfo bg-color="primary-light" is-tile>
        <template #header>
          <p class="text-black">サンプル見出し アイコン無し＋線無し</p>
        </template>
        <div class="flex justify-start items-center">
          内容が入ります内容が入ります内容が入ります内容が入ります内容が入ります
        </div>
      </UiCardInfo>
    </div>

    <div class="mb-10">
      <ContainersCsvFileUpload />
    </div>
  </div>
</template>
