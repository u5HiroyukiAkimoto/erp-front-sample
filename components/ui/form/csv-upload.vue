<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', {
  default: () => [],
})
const errorMessage = defineModel<string>('errorMessage', {
  default: '',
})

const internalFileData = computed({
  get: () => fileData.value,
  set: (val) => (fileData.value = val),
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
    errorMessage.value = 'SVファイルを選択してください。'
  } else {
    errorMessage.value = ''
  }
}
</script>
<template>
  <UiCardInfo bg-color="gray-light" icon="mdi-upload">
    <template #header>
      <p>CSVファイルを選択してアップロードしてください</p>
    </template>
    <v-file-upload
      v-model="internalFileData"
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
    <div class="w-full flex flex-wrap justify-center mt-3">
      <v-btn
        color="primaryDark"
        text="アップロード"
        size="large"
        :disabled="!fileData.length || errorMessage.length > 1"
      >
        <template #prepend>
          <v-icon icon="mdi-upload" />
        </template>
      </v-btn>
    </div>
  </UiCardInfo>
</template>
