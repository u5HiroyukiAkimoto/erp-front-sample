<script setup lang="ts">
interface Props {
  type: 'credit' | 'debit'
}

const props = defineProps<Props>()

const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })

const emit = defineEmits<{
  upload: []
}>()

const activePanel = ref<string | null>(null)

const title = computed(() =>
  props.type === 'credit' ? '入金CSV変換' : '出金CSV変換'
)

const description = computed(() =>
  props.type === 'credit'
    ? 'リチェルカOCRの入金CSVファイルをアップロードしてください'
    : 'リチェルカOCRの出金CSVファイルをアップロードしてください'
)

watch(
  () => errorMessage.value,
  (message) => {
    if (message) {
      activePanel.value = 'ocr-upload'
    }
  }
)

watch(
  () => fileData.value.length,
  (length) => {
    if (length > 0) {
      activePanel.value = 'ocr-upload'
    }
  }
)

const handleUpload = () => {
  emit('upload')
}
</script>

<template>
  <v-expansion-panels
    v-model="activePanel"
    variant="accordion"
    class="rounded-lg border border-gray-light bg-white shadow-sm"
  >
    <v-expansion-panel value="ocr-upload" elevation="0" rounded="lg">
      <v-expansion-panel-title class="py-4 px-4 bg-gray-50 rounded-t-lg">
        <div class="flex items-center gap-3 w-full">
          <v-avatar size="36" color="primary" variant="tonal">
            <v-icon
              icon="mdi-file-document-outline"
              color="primaryDark"
              size="22"
            />
          </v-avatar>
          <div class="flex flex-col text-left flex-1">
            <span class="font-semibold text-gray-800">
              {{ title }}
            </span>
            <span class="mt-2 text-gray-500">
              リチェルカOCRからダウンロードしたCSVファイルをアップロード
              して、一括アップロード用のCSVに変換します
            </span>
          </div>
        </div>
      </v-expansion-panel-title>
      <v-expansion-panel-text class="px-4 pb-5 pt-4 bg-white rounded-b-lg">
        <v-alert type="info" variant="tonal" class="mb-4">
          {{ description }}
        </v-alert>

        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          @upload="handleUpload"
        />
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>
