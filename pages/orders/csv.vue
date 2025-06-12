<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDのCSVインポート',
      to: '/orders/csv',
    },
  ],
})

const fileData = ref<File[]>([])
const errorMessage = ref('')
</script>

<template>
  <!-- <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay> -->
  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <div class="mb-4">
    <UiCardInfo bg-color="primary-light" icon="mdi-file-delimited">
      <template #header>
        <p>専用のCSVファイルを作成してください</p>
      </template>
      <div class="flex justify-between flex-wrap items-center">
        <span>
          複数のオーダーIDをまとめて登録する場合は、専用CSVファイルが必要です。
        </span>
        <v-btn color="primaryDark" text="一括登録用CSVテンプレート">
          <template #prepend>
            <v-icon icon="mdi-download" color="white" />
          </template>
        </v-btn>
      </div>
    </UiCardInfo>
  </div>

  <div class="mb-4">
    <UiFormCsvUpload
      v-model:file-data="fileData"
      v-model:error-message="errorMessage"
    />
  </div>

  <ContainersOrdersTable />

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/orders">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>

  <div class="px-10"></div>
</template>
