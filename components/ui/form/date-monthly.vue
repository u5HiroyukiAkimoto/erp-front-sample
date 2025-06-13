<script setup lang="ts">
import dayjs from 'dayjs'

interface Props {
  label: string
  tooltip?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM',
})

const modelValue = defineModel<Date | string | null>()
const format = (date: Date | string | null) => {
  if (!date) return ''
  return dayjs(date).format('YYYY/MM')
}
</script>

<template>
  <label class="text-gray text-sm w-full">
    <span>{{ props.label }}</span>
    <v-tooltip v-if="props.tooltip" location="top" :text="props.tooltip">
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
      :display-format="format"
    />
  </label>
</template>
