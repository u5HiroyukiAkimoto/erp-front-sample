<script setup lang="ts">
const fileData = ref<File[]>([])
</script>

<template>
  <UiTransactionsCsvUpload v-model:file-data="fileData" />
</template>
