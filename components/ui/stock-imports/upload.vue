<script setup lang="ts">
const fileData = ref<File[]>([])
const errorMessage = ref('')
const tab = ref<string | null>('credits')
</script>
<template>
  <UiFormCsvUpload
    v-model:file-data="fileData"
    v-model:error-message="errorMessage"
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
