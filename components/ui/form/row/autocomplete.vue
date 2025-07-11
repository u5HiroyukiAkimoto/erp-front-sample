<script setup lang="ts">
import type { BaseAutoCompleteOption } from '@/components/containers/transactions/types'

type Props = {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  items: BaseAutoCompleteOption[]
  readonly?: boolean
  isEditable?: boolean
  maxlength?: number
  multiple?: boolean
  chips?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  required: false,
  readonly: false,
  isEditable: true,
  maxlength: 100,
  multiple: false,
})

const { required, maxlength } = toRefs(props)

const modelValue = defineModel<string | string[] | number | number[] | null>()

const rules = [
  (value: string | number | undefined) => {
    const val = value === undefined || value === null ? '' : String(value)
    return required.value ? val.length > 0 || '必須項目です' : true
  },
  (value: string | number | undefined) => {
    const val = value === undefined || value === null ? '' : String(value)
    return (
      val.length <= maxlength.value || `最大文字数は${maxlength.value}文字です`
    )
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
    <template v-if="isEditable">
      <v-autocomplete
        v-model="modelValue"
        :items="items"
        :placeholder="placeholder"
        :readonly="readonly"
        color="primaryDark"
        bg-color="white"
        variant="outlined"
        density="compact"
        class="px-2 col-span-2"
        hide-details
        :rules
        :chips
        :multiple
        />
    </template>
    <template v-else>
      <span class="p-2 text-gray-700">
        {{ modelValue }}
      </span>
    </template>
  </div>
</template>
