<script setup lang="ts">
const props = defineProps<{
  fileData: File[]
  errorMessage: string
}>()
const emit = defineEmits<{
  'update:fileData': [value: File[] | []]
  'update:errorMessage': [value: string | '']
}>()

const internalFileData = computed({
  get: () => props.fileData,
  set: (val) => emit('update:fileData', val),
})

// validation
const handleFileChange = (files: File[]) => {
  const file = files[0]
  if (!file) {
    emit('update:fileData', [])
    emit('update:errorMessage', '')
    return
  }

  if (!file.name.endsWith('.csv')) {
    emit('update:errorMessage', 'CSVファイルを選択してください。')
  } else {
    emit('update:errorMessage', '')
  }
}
</script>
<template>
  <div class="px-10">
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
      <p v-if="props.errorMessage" class="text-red-500 text-sm mt-2">
        {{ props.errorMessage }}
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
  </div>
</template>

<style scoped></style>
