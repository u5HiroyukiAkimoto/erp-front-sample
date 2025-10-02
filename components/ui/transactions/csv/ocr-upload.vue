<script setup lang="ts">
interface Props {
  type: 'credit' | 'debit'
  loading?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  disabled: false,
})

const emit = defineEmits<{
  convert: [file: File]
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const dragover = ref(false)

const title = computed(() =>
  props.type === 'credit' ? '入金OCR変換' : '出金OCR変換'
)

const description = computed(() =>
  props.type === 'credit'
    ? 'リチェルカOCRの入金CSVファイルをアップロードしてください'
    : 'リチェルカOCRの出金CSVファイルをアップロードしてください'
)

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
  }
}

const handleDrop = (event: DragEvent) => {
  dragover.value = false
  const files = event.dataTransfer?.files
  if (files && files.length > 0) {
    selectedFile.value = files[0]
  }
}

const handleDragOver = (event: DragEvent) => {
  event.preventDefault()
  dragover.value = true
}

const handleDragLeave = () => {
  dragover.value = false
}

const triggerFileSelect = () => {
  fileInput.value?.click()
}

const handleConvert = () => {
  if (selectedFile.value) {
    emit('convert', selectedFile.value)
  }
}

const clearFile = () => {
  selectedFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

watch(
  () => props.loading,
  (loading) => {
    if (!loading) {
      clearFile()
    }
  }
)
</script>

<template>
  <v-card>
    <v-card-title class="bg-primary text-white">
      <v-icon class="mr-2">mdi-file-document-outline</v-icon>
      {{ title }}
    </v-card-title>

    <v-card-text class="pt-4">
      <v-alert type="info" variant="tonal" class="mb-4">
        {{ description }}
      </v-alert>

      <!-- ファイルドロップエリア -->
      <div
        class="file-drop-area"
        :class="{ 'drag-over': dragover }"
        @drop.prevent="handleDrop"
        @dragover.prevent="handleDragOver"
        @dragleave="handleDragLeave"
        @click="triggerFileSelect"
      >
        <input
          ref="fileInput"
          type="file"
          accept=".csv"
          style="display: none"
          @change="handleFileSelect"
        />

        <div v-if="!selectedFile" class="text-center py-8">
          <v-icon size="64" color="grey-lighten-1">mdi-cloud-upload</v-icon>
          <p class="text-h6 mt-4">CSVファイルをドロップまたはクリック</p>
          <p class="text-body-2 text-grey">対応形式: .csv</p>
        </div>

        <div v-else class="text-center py-8">
          <v-icon size="64" color="success">mdi-file-check</v-icon>
          <p class="text-h6 mt-4">{{ selectedFile.name }}</p>
          <p class="text-body-2 text-grey">
            {{ (selectedFile.size / 1024).toFixed(2) }} KB
          </p>
          <v-btn
            color="error"
            variant="text"
            size="small"
            class="mt-2"
            @click.stop="clearFile"
          >
            <v-icon class="mr-1">mdi-close</v-icon>
            削除
          </v-btn>
        </div>
      </div>

      <div class="d-flex justify-end mt-4">
        <v-btn
          color="primary"
          :loading="loading"
          :disabled="!selectedFile || disabled"
          @click="handleConvert"
        >
          <v-icon class="mr-2">mdi-sync</v-icon>
          変換実行
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.file-drop-area {
  border: 2px dashed #ccc;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.file-drop-area:hover {
  border-color: #1976d2;
  background-color: #f5f5f5;
}

.file-drop-area.drag-over {
  border-color: #1976d2;
  background-color: #e3f2fd;
}
</style>
