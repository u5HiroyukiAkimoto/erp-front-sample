<script setup lang="ts">
interface Props {
  modelValue: string
  label: string
  tooltip?: string
  placeholder?: string
}

const props = defineProps<Props>()
const { tooltip = '', placeholder = 'YYYY/MM/DD' } = props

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

    <v-date-input
      :model-value="modelValue"
      bg-color="white"
      prepend-icon=""
      color="primaryDark"
      variant="outlined"
      density="compact"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </label>
</template>
