<script setup lang="ts">
const fileData = ref<File[]>([])
const errorMessage = ref('')
const tab = ref<string | null>('credits')
</script>

<template>
  <v-tabs
    v-model="tab"
    bg-color="gray-light"
    grow
    class="rounded-t-md"
    selected-class="isSelected"
  >
    <v-tab value="credits">入金情報登録</v-tab>
    <v-tab value="debits">支払情報登録</v-tab>
  </v-tabs>
  <div class="border-2 border-primary-dark rounded-b-md pb-4 bg-gray-light">
    <div
      class="flex justify-start items-center text-lg font-bold text-primary-dark pt-3 px-4"
    >
      <div class="mr-2">
        <v-icon icon="mdi-upload" />
      </div>
      <p>CSVファイルを選択してアップロードしてください</p>
    </div>
    <v-card-text>
      <v-tabs-window v-model="tab">
        <v-tabs-window-item value="credits">
          <UiTransactionsCsvUpload
            v-model:file-data="fileData"
            v-model:error-message="errorMessage"
        /></v-tabs-window-item>

        <v-tabs-window-item value="debits">
          <UiTransactionsCsvUpload
            v-model:file-data="fileData"
            v-model:error-message="errorMessage"
        /></v-tabs-window-item>
      </v-tabs-window>
    </v-card-text>

    <div class="w-full flex flex-wrap justify-center mt-3">
      <v-btn
        color="primaryDark"
        text="アップロード"
        size="large"
        :disabled="!fileData.length || errorMessage.length > 1"
      >
        <template #prepend>
          <v-icon icon="mdi-upload" />
        </template>
      </v-btn>
    </div>
  </div>
</template>

<style scoped>
:deep(.isSelected) {
  @apply bg-primary-dark text-white;
}

:deep(.v-ripple__container) {
  @apply bg-white opacity-10;
}

:deep(.v-tab__slider) {
  @apply hidden;
}
</style>
