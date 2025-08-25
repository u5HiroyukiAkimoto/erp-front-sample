<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })

const emit = defineEmits<{
  upload: []
}>()

const handleUpload = () => {
  emit('upload')
}
</script>
<template>
  <UiFormCsvUpload
    v-model:file-data="fileData"
    v-model:error-message="errorMessage"
    @upload="handleUpload"
  />
</template>
