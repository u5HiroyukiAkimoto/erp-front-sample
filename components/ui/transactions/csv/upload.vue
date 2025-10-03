<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })

const emit = defineEmits<{ upload: [] }>()
const handleUpload = () => emit('upload')
</script>

<template>
  <!-- title CSVで一括登録 -->
  <div class="flex items-center mb-2">
    <VIcon
      icon="mdi-file-document-outline"
      size="22"
      class="mr-2"
      color="primaryDark"
    />
    <h2 class="text-lg font-semibold">CSVで一括登録</h2>
  </div>

  <UiFormCsvUpload
    v-model:file-data="fileData"
    v-model:error-message="errorMessage"
    is-simple
    @upload="handleUpload"
  />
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
