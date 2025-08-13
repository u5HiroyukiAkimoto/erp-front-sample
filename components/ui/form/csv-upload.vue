<script setup lang="ts">
type Props = {
  isSimple?: boolean
}

const { isSimple } = defineProps<Props>()

const fileData = defineModel<File[]>('fileData', {
  default: () => [],
})
const errorMessage = defineModel<string>('errorMessage', {
  default: '',
})

const emit = defineEmits(['upload'])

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

const handleUpload = () => {
  emit('upload')
}
</script>
<template>
  <UiCardInfo bg-color="gray-light" icon="mdi-upload" :is-tile="isSimple">
    <template #header>
      <p>CSVファイルを選択してアップロードしてください</p>
    </template>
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
    <div class="w-full flex flex-wrap justify-center mt-3">
      <v-btn
        color="primaryDark"
        text="アップロード"
        :disabled="!fileData.length || errorMessage.length > 1"
        @click="handleUpload"
      >
        <template #prepend>
          <v-icon icon="mdi-upload" />
        </template>
      </v-btn>
    </div>
  </UiCardInfo>
</template>
