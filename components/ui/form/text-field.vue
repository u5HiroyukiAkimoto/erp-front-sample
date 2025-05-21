<script setup lang="ts">
interface Props {
  modelValue: string | number
  label: string
  tooltip?: string
  prefix?: string
  type?: string
  placeholder?: string
  appendText?: string
}

const { tooltip, label, prefix, type, placeholder, appendText } = withDefaults(
  defineProps<Props>(),
  {
    tooltip: '',
    prefix: '',
    type: 'text',
    placeholder: '',
    appendText: '',
  }
)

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
      :prefix="prefix"
      :type="type"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
    >
      <template v-if="appendText" #append>
        <span>{{ appendText }}</span>
      </template>
    </v-text-field>
  </label>
</template>
