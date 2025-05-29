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
  <div>
    <div class="flex border rounded-md overflow-hidden">
      <v-file-input
        ref="fileInputRef"
        v-model="fileData"
        accept=".csv"
        tile
        class="overflow-hidden bg-white"
        center-affix
        variant="plain"
        prepend-icon=""
        :clearable="false"
        hide-details="auto"
        @update:modelValue="handleFileChange"
      />
      <div class="flex items-stretch border-l">
        <v-btn
          tile
          flat
          class="h-auto bg-primaryLight"
          :disabled="!fileData ? true : false"
          @click="resetFileValue"
          >取消</v-btn
        >
      </div>
      <div class="flex items-stretch border-l">
        <v-btn
          tile
          flat
          class="h-auto bg-primaryLight"
          @click="triggerFileSelect"
          >参照</v-btn
        >
      </div>
    </div>
    <p v-if="errorMessage" class="text-red-500 text-sm mt-2">
      {{ errorMessage }}
    </p>
  </div>
</template>

<style scoped>
:deep(.v-field__input) {
  @apply py-4 px-3;
}
:deep(.v-btn--disabled .v-btn__overlay) {
  @apply bg-white;
}
</style>
