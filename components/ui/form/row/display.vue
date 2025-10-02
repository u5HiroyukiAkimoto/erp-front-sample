<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  cols?: number
  col?: number
  appendText?: string
  withBorderBottom?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  cols: 3,
  col: 1,
  appendText: '',
  withBorderBottom: false,
})

const modelValue = defineModel<string | number | string[] | number[] | null>()

const valueCols = computed(() => {
  const result = props.cols - props.col
  return Math.max(1, Math.min(12, result))
})
</script>

<template>
  <div
    class="text-sm grid items-center !border-gray"
    :class="[
      `grid-cols-${props.cols}`,
      props.withBorderBottom ? 'border-b' : '',
    ]"
  >
    <div
      class="flex items-center justify-between gap-4 px-4 py-5 h-full"
      :class="[
        `col-span-${props.col}`,
        props.label ? 'bg-gray-200' : 'bg-white',
      ]"
    >
      <div
        class="flex items-center"
        :class="props.label ? 'bg-gray-200' : 'bg-white'"
      >
        <span>{{ label }}</span>
        <v-tooltip v-if="props.tooltip" location="top" :text="tooltip">
          <template #activator="{ props: tooltipProps }">
            <font-awesome-icon
              v-bind="tooltipProps"
              :icon="['fas', 'question-circle']"
              class="text-gray-400 ml-1 hover:text-gray-600"
            />
          </template>
        </v-tooltip>
      </div>
    </div>
    <span class="p-2 text-gray-700" :class="`col-span-${valueCols}`">
      {{ modelValue }}
      <span v-if="appendText" class="ml-1">{{ appendText }} </span>
    </span>
  </div>
</template>
