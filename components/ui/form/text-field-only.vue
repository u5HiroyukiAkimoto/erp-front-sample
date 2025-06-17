<script setup lang="ts">
type Props = {
  placeholder?: string
  required?: boolean
  appendText?: string
  readonly?: boolean
  isEditable?: boolean
  maxlength?: number
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  required: false,
  appendText: '',
  readonly: false,
  isEditable: true,
  maxlength: 100,
})

const { required, maxlength } = toRefs(props)

const modelValue = defineModel<string | number>()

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
  <template v-if="isEditable">
    <v-text-field
      v-model="modelValue"
      class="px-2 mt-4"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :readonly
      :placeholder
      :rules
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
</template>
