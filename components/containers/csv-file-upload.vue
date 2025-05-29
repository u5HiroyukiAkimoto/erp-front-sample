<script setup lang="ts">
const fileInputRef = ref()
const errorMessage = ref('')
const fileData = ref<File | null>(null)

const triggerFileSelect = () => {
  fileInputRef.value?.$el.querySelector('input[type="file"]')?.click()
}
const resetFileValue = () => {
  fileInputRef.value?.reset()
  fileData.value = null
  errorMessage.value = ''
}

// validation
const handleFileChange = (files: File[]) => {
  const file = Array.isArray(files) ? files[0] : files
  if (!file) {
    errorMessage.value = ''
    return
  }

  if (!file.name.endsWith('.csv')) {
    errorMessage.value = 'CSVファイルを選択してください。'
  } else {
    errorMessage.value = ''
  }
}
</script>

<template>
  <div class="px-10">
    <UiBoxInfo bg-color="gray-light" icon="mdi-upload">
      <template #header>
        <p>CSVファイルを選択してアップロードしてください</p>
      </template>
      <div class="flex justify-start items-start">
        <div class="w-3/4 pr-10">
          <UiFormCsvUpload />
        </div>
        <div class="w-1/4 flex flex-wrap justify-end">
          <UiButtonPrimary text="CSVアップロード" href="" is-target-blank />
        </div>
      </div>
    </UiBoxInfo>
  </div>
</template>
