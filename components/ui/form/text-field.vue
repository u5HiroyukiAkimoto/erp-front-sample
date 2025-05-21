<script setup lang="ts">
interface Props {
  modelValue: string | number
  label: string
  tooltip?: string
  maxlength?: string | number
  prefix?: string
  type?: string
  placeholder?: string
  appendText?: string
  rows?: string | number
}

const {
  tooltip,
  label,
  maxlength,
  prefix,
  type,
  placeholder,
  appendText,
  rows,
} = withDefaults(defineProps<Props>(), {
  tooltip: '',
  maxlength: undefined,
  prefix: '',
  type: 'text',
  placeholder: '',
  appendText: '',
  rows: undefined,
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="text-gray text-sm w-full">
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

    <v-text-field
      :model-value="modelValue"
      bg-color="white"
      variant="outlined"
      density="compact"
      :maxlength="maxlength"
      :prefix="prefix"
      :type="type"
      :placeholder="placeholder"
      :rows="rows"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <template v-if="appendText" #append>
        <span>{{ appendText }}</span>
      </template>
    </v-text-field>
  </label>
</template>
