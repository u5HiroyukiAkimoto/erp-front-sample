<script setup lang="ts">
interface Props {
  modelValue: string | number
  label: string
  tooltip?: string
  placeholder?: string
}

const props = defineProps<Props>()
const { tooltip = '', label, placeholder = '' } = props

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="text-sm flex items-center border">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-3 w-48"
    >
      <div class="flex items-center bg-gray-200">
        <div class="max-w-28">{{ label }}</div>
        <v-tooltip location="top" :text="tooltip">
          <template #activator>
            <font-awesome-icon
              :icon="['fas', 'question-circle']"
              class="text-gray-400 ml-1 hover:text-gray-600"
            />
          </template>
        </v-tooltip>
      </div>

      <div class="flex items-center">
        <span class="pt-1 text-red-500 text-lg">*</span>
      </div>
    </div>

    <v-text-field
      :model-value="modelValue"
      class="m-2"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </label>
</template>
<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}
</style>
