<!-- eslint-disable @typescript-eslint/no-unused-vars -->
<script setup lang="ts">
interface Props {
  items: { label: string; value: string | number | boolean }[]
  label: string
  tooltip?: string
}

// eslint-disable-next-line no-unused-vars
const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
})

const modelValue = defineModel<string | number | boolean | null>()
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
      v-model="modelValue"
      :items="items"
      item-title="label"
      item-value="value"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
    />
  </label>
</template>
