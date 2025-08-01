<script setup lang="ts">
const fileData = ref<File[]>([])
</script>

<template>
  <div class="mb-4">
    <v-alert
      text="当月分の在庫データを取り込むことができます"
      type="warning"
      variant="tonal"
    />
  </div>
  <UiStockImportsCsvUpload v-model:file-data="fileData" />
</template>
