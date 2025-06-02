<script setup lang="ts">
const fileData = ref<File[]>([])
const errorMessage = ref('')
</script>

<template>
  <div class="px-10">
    <UiCardInfo bg-color="gray-light" icon="mdi-upload">
      <template #header>
        <p>CSVファイルを選択してアップロードしてください</p>
      </template>

      <UiFormCsvUpload
        v-model:file-data="fileData"
        v-model:error-message="errorMessage"
      />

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
    </UiCardInfo>
  </div>
</template>
