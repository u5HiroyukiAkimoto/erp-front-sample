<script setup lang="ts">
const fileData = ref<File[]>([])
</script>

<template>
  <UiStockImportsCsvUpload v-model:file-data="fileData" />
</template>
