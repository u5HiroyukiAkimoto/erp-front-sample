<script setup lang="ts">
const fileData = ref<File[]>([])
</script>

<template>
  <UiStockImportsUpload v-model:file-data="fileData" />
</template>
