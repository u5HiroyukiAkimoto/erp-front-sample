<script setup lang="ts">
const fileData = defineModel<File[]>('fileData', { default: () => [] })
const errorMessage = defineModel<string>('errorMessage', { default: '' })
const tab = defineModel<string | null>('tab', { default: 'credits' })

const emit = defineEmits<{ upload: [] }>()
const handleUpload = () => emit('upload')
</script>

<template>
  <v-tabs
    v-model="tab"
    bg-color="gray-light"
    grow
    class="rounded-t-md"
    selected-class="isSelected"
  >
    <v-tab value="credits">入金情報登録</v-tab>
    <v-tab value="debits">支払情報登録</v-tab>
  </v-tabs>

  <div class="border-2 border-primary-dark rounded-b-md">
    <v-tabs-window v-model="tab">
      <v-tabs-window-item value="credits">
        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          @upload="handleUpload"
        />
      </v-tabs-window-item>
      <v-tabs-window-item value="debits">
        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          @upload="handleUpload"
        />
      </v-tabs-window-item>
    </v-tabs-window>
  </div>
</template>

<style scoped>
:deep(.isSelected) {
  @apply bg-primary-dark text-white;
}
:deep(.v-ripple__container) {
  @apply bg-white opacity-10;
}
:deep(.v-tab__slider) {
  @apply hidden;
}
</style>
