<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', {
  default: () => [],
})
const errorMessage = defineModel<string>('errorMessage', {
  default: '',
})

// validation
const handleFileChange = (files: File[]) => {
  const file = files[0]
  if (!file) {
    fileData.value = []
    errorMessage.value = ''
    return
  }

  if (!file.name.endsWith('.csv')) {
    errorMessage.value = 'CSVファイルをアップロードしてください。'
  } else {
    errorMessage.value = ''
  }
}
</script>
<template>
  <v-file-upload
    v-model="fileData"
    density="compact"
    clearable
    accept=".csv"
    title="ドラックアンドドロップまたはファイルを選択"
    icon="mdi-upload"
    @update:model-value="handleFileChange"
  >
    <template #item="{ props: itemProps }">
      <v-file-upload-item v-bind="itemProps" lines="one" nav>
        <template #clear="{ props: clearProps }">
          <v-btn color="danger" v-bind="clearProps" />
        </template>
      </v-file-upload-item>
    </template>
  </v-file-upload>
  <p v-if="errorMessage" class="text-red-500 text-sm mt-2">
    {{ errorMessage }}
  </p>
</template>
