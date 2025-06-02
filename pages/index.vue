<script setup lang="ts">
definePageMeta({
  breadcrumbs: [
    {
      title: 'ホーム',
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
      <UiCardInfo bg-color="gray-light" icon="mdi-upload">
        <template #header>
          <p>CSVファイルを選択してアップロードしてください</p>
        </template>
        <v-file-upload
          density="compact"
          clearable
          title="ドラックアンドドロップまたはファイルを選択"
          :icon="mdi - upload"
        >
          <template #item="{ props: itemProps }">
            <v-file-upload-item v-bind="itemProps" lines="one" nav>
              <template #clear="{ props: clearProps }">
                <v-btn color="danger" v-bind="clearProps" />
              </template>
            </v-file-upload-item>
          </template>
        </v-file-upload>

        <div class="w-full flex flex-wrap justify-center mt-3">
          <v-btn color="primaryDark" text="アップロード" size="large">
            <template #prepend>
              <v-icon icon="mdi-upload" />
            </template>
          </v-btn>
        </div>
      </UiCardInfo>
    </div>
    <div class="mb-10">
      <ContainersCsvFileUpload />
    </div>
  </div>
</template>
