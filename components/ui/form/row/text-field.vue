<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  appendText?: string
  readonly?: boolean
  maxlength?: number
  fullWidth?: boolean
  type?: 'text' | 'number'
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  required: false,
  appendText: '',
  readonly: false,
  maxlength: 100,
  fullWidth: false,
  type: 'text',
})

const { required, maxlength } = toRefs(props)

const modelValue = defineModel<string | number | null>()

const emit = defineEmits(['blur'])

const handleBlur = (event: Event) => {
  emit('blur', event)
}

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
  <div
    class="text-sm grid grid-cols-3 items-center !border-gray"
    :class="{
      'lg:grid-cols-6': fullWidth,
    }"
  >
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
    <v-text-field
      v-model="modelValue"
      class="px-2 mt-4 col-span-2"
      :class="{ 'lg:col-span-5': fullWidth }"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :type
      :readonly
      :placeholder
      :rules
      @blur="handleBlur"
    >
      <template v-if="appendText" #append>
        <span class="text-gray-500">{{ appendText }}</span>
      </template>
    </v-text-field>
  </div>
</template>
