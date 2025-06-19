<script setup lang="ts">
type Props = {
  tooltip?: string
  label: string
  placeholder?: string
  required?: boolean
  readonly?: boolean
  isEditable?: boolean
  precision?: number
  maxlength?: number
  appendText?: string
  disabled?: boolean
  maxCount?: number
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  required: false,
  readonly: false,
  isEditable: true,
  precision: 0,
  maxlength: 100,
  appendText: '',
  disabled: false,
  maxCount: 9999999999,
})

const { required, maxlength } = toRefs(props)

const modelValue = defineModel<number | null>()

const rules = [
  (value: string | number | undefined) => {
    const val = value == null ? '' : String(value)
    return required.value ? val.length > 0 || '必須項目です' : true
  },
  (value: string | number | undefined) => {
    const val = value == null ? '' : String(value)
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
      <v-number-input
        v-model="modelValue"
        class="px-2 mt-4 col-span-2"
        color="primaryDark"
        bg-color="white"
        density="compact"
        variant="outlined"
        control-variant="hidden"
        :disabled
        :placeholder
        :precision
        :rules
        :max="maxCount"
      >
        <template v-if="appendText" #append>
          <span class="text-gray-700">{{ appendText }}</span>
        </template>
      </v-number-input>
    </template>

    <template v-else>
      <span class="p-2 text-gray-700">
        {{ modelValue }}
        <span v-if="appendText" class="ml-1">{{ appendText }} </span>
      </span>
    </template>
  </div>
</template>
