<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  rows?: number
  maxlength?: number
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  required: false,
  rows: 3, // デフォルトの行数
  maxlength: 100, // デフォルトの最大文字数
  isEditable: true,
})
const { tooltip, label, placeholder, required, rows, maxlength, isEditable } =
  props

const modelValue = defineModel<string>()

const rules = [
  (value: string | undefined) => {
    const val = value || ''
    return required ? val.length > 0 || '必須項目です' : true
  },
  (value: string | undefined) => {
    const val = value || ''
    return val.length <= maxlength || `最大文字数は${maxlength}文字です`
  },
]
</script>

<template>
  <div class="text-sm items-start !border-gray grid grid-cols-6">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full col-span-2 lg:col-span-1"
    >
      <div class="flex items-center bg-gray-200">
        <span>{{ label }}</span>
        <v-tooltip v-if="tooltip" location="top" :text="tooltip">
          <template #activator="{ props: tooltipProps }">
            <font-awesome-icon
              v-bind="tooltipProps"
              :icon="['fas', 'question-circle']"
              class="text-gray-400 ml-1 hover:text-gray-600"
            />
          </template>
        </v-tooltip>
      </div>

      <font-awesome-icon
        v-if="required"
        :icon="['fas', 'asterisk']"
        class="text-xs text-red-500"
      />
    </div>

    <v-textarea
      v-if="isEditable"
      v-model="modelValue"
      class="px-2 mt-4 col-span-4 lg:col-span-5"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :rows
      :rules
      :placeholder
      auto-grow
    />

    <!-- // 上下中央寄せにしたい -->
    <div v-else class="col-span-4 lg:col-span-5 px-2 h-full flex items-center">
      <p class="text-gray-700">{{ modelValue || '未入力' }}</p>
    </div>
  </div>
</template>
