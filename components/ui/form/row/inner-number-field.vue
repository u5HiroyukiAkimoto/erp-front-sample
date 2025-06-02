<script setup lang="ts">
interface Props {
  placeholder?: string
  required?: boolean
  readonly?: boolean
  isEditable?: boolean
  precision?: number
  maxlength?: number
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  required: false,
  readonly: false,
  isEditable: true,
  precision: 2,
  maxlength: 100,
})
const { placeholder, required, precision, isEditable } = props

const modelValue = defineModel<number>()

const rules = [
  (value: number | undefined) => {
    return (
      (value != null && value >= 0 && value <= 100) ||
      '0〜100の範囲で入力してください'
    )
  },
  (value: number | undefined) => {
    return value != null || '必須項目です'
  },
]
</script>

<template>
  <template v-if="isEditable">
    <v-number-input
      v-model="modelValue"
      color="primaryDark"
      class="w-28"
      bg-color="white"
      density="compact"
      variant="outlined"
      control-variant="hidden"
      :required
      :placeholder
      :precision
      :rules
    />
  </template>

  <template v-else>
    <span class="p-2 text-gray-700">
      {{ modelValue }}
    </span>
  </template>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}
</style>
