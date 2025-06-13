<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
})

const modelValue = defineModel<string | number | string[]>()
</script>

<template>
  <div class="text-sm grid grid-cols-3 items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full"
    >
      <div class="flex items-center bg-gray-200">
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
    <span class="p-2 text-gray-700">
      {{ modelValue }}
    </span>
  </div>
</template>
