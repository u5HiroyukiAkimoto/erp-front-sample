<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })

const emit = defineEmits<{ upload: [] }>()
const handleUpload = () => emit('upload')
</script>

<template>
  <UiCardInfo icon="mdi-file-document-outline">
    <template #header>
      <p>CSVで一括登録</p>
    </template>
    <template #default>
      <v-alert type="info" variant="tonal" class="mb-4">
        CSVファイルをアップロードしてください
      </v-alert>

      <UiFormCsvUpload
        v-model:file-data="fileData"
        v-model:error-message="errorMessage"
        is-simple
        @upload="handleUpload"
      />
    </template>
  </UiCardInfo>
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
