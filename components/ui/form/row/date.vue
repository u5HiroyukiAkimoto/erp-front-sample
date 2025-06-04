<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  isEditable: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM/DD',
  required: false,
  isEditable: true,
  disabled: false,
})

const { required } = toRefs(props)

// 文字列またはDateオブジェクトを受け付けるように変更
const modelValue = defineModel<string | Date>()
const rules = [
  (value: string | Date | undefined) => {
    const val = value ? String(value) : ''
    return required.value ? val.length > 0 || '必須項目です' : true
  },
]
</script>

<template>
  <div class="text-sm grid grid-cols-3 items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full"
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
    <v-date-input
      v-if="isEditable"
      v-model="modelValue"
      class="px-2 mt-4 col-span-2"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :rules
      :disabled
      :placeholder
    />

    <div v-else class="px-2 col-span-2">
      <span>{{ modelValue ? String(modelValue) : '未設定' }}</span>
    </div>
  </div>
</template>
