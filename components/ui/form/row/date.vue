<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM/DD',
  required: false,
  isEditable: true,
})
const { label, tooltip, placeholder, required, isEditable } = props

// 文字列またはDateオブジェクトを受け付けるように変更
const modelValue = defineModel<string | Date>()
const rules = [
  (value: string | Date | undefined) => {
    const val = value ? String(value) : ''
    return required ? val.length > 0 || '必須項目です' : true
  },
]
</script>

<template>
  <div class="text-sm flex items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 w-56 h-full"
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
    <template v-if="isEditable">
      <v-date-input
        v-model="modelValue"
        class="px-2 mt-4"
        color="primaryDark"
        bg-color="white"
        variant="outlined"
        density="compact"
        :placeholder="placeholder"
        :rules
      />
    </template>
    <template v-else>
      <div class="px-2 text-gray-700">
        {{ modelValue ? String(modelValue) : '未設定' }}
      </div>
    </template>
  </div>
</template>
