<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  appendText?: string
  readonly?: boolean
  isEditable?: boolean
  maxlength?: number
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  required: false,
  appendText: '',
  readonly: false,
  isEditable: true,
  maxlength: 100,
})
const {
  tooltip,
  label,
  placeholder,
  required,
  appendText,
  readonly,
  isEditable,
} = props

const modelValue = defineModel<string | number>()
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
      <v-text-field
        v-model="modelValue"
        class="p-2"
        color="primaryDark"
        bg-color="white"
        variant="outlined"
        density="compact"
        :readonly
        :placeholder
        :rules="[
          (value: string) => required ? !!value || '必須項目です' : true,
          (value: string) => value.length <= maxlength || `最大文字数は${maxlength}文字です`
        ]"
      >
        <template v-if="appendText" #append>
          <span class="text-gray-500">{{ appendText }}</span>
        </template>
      </v-text-field>
    </template>

    <template v-else>
      <span class="p-2 text-gray-700">
        {{ modelValue }}
      </span>
    </template>
  </div>
</template>
<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}
</style>
