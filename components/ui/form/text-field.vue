<!-- eslint-disable @typescript-eslint/no-unused-vars -->
<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  prefix?: string
  type?: string
  placeholder?: string
  appendText?: string
}

// eslint-disable-next-line no-unused-vars
const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  prefix: '',
  type: 'text',
  placeholder: '',
  appendText: '',
})

const modelValue = defineModel<string | number>()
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
      v-model="modelValue"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :prefix="prefix"
      :type="type"
      :placeholder="placeholder"
      :append-text="appendText"
    />
  </label>
</template>
