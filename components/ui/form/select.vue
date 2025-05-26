<script setup lang="ts">
interface Props {
  modelValue: string | number
  items: string[] | { text: string; value: string | number }[]
  label: string
  tooltip?: string
}

const props = defineProps<Props>()
const { tooltip = '' } = props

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

    <v-select
      :model-value="modelValue"
      :items="items"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </label>
</template>
