<script setup lang="ts">
const fileData = ref<File[]>([])
const errorMessage = ref('')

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
