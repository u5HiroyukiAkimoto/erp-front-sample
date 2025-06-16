<script setup lang="ts">
const fileData = ref<File[]>([])
const errorMessage = ref('')
</script>

<template>
  <UiFormCsvUpload
    v-model:file-data="fileData"
    v-model:error-message="errorMessage"
  />
</template>
