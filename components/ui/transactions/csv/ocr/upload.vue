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

const title = computed(() =>
  props.type === 'credit' ? '入金OCR変換' : '出金OCR変換'
)

const description = computed(() =>
  props.type === 'credit'
    ? 'リチェルカOCRの入金CSVファイルをアップロードしてください'
    : 'リチェルカOCRの出金CSVファイルをアップロードしてください'
)

const handleUpload = () => {
  emit('upload')
}
</script>

<template>
  <UiCardInfo
    bg-color="primary"
    icon="mdi-file-document-outline"
    text-color="white"
  >
    <template #header>
      <p class="text-white">{{ title }}</p>
    </template>
    <template #default>
      <v-alert type="info" variant="tonal" class="mb-4">
        {{ description }}
      </v-alert>

      <UiFormCsvUpload
        v-model:file-data="fileData"
        v-model:error-message="errorMessage"
        is-simple
        @upload="handleUpload"
      />
    </template>
  </UiCardInfo>
</template>
