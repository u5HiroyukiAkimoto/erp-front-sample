<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM/DD',
})
const { tooltip, placeholder } = props

const modelValue = defineModel<string | Date>()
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
      v-model="modelValue"
      bg-color="white"
      prepend-icon=""
      color="primaryDark"
      variant="outlined"
      density="compact"
      :placeholder="placeholder"
    />
  </label>
</template>
