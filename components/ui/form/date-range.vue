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

const startValue = defineModel<Date | string | null>('start', {
  default: null,
})
const endValue = defineModel<Date | string | null>('end', {
  default: null,
})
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

    <div class="flex items-center gap-2">
      <v-date-input
        v-model="startValue"
        bg-color="white"
        prepend-icon=""
        color="primaryDark"
        variant="outlined"
        density="compact"
        :placeholder="placeholder"
      />
      <span class="ml-2">〜</span>
      <v-date-input
        v-model="endValue"
        bg-color="white"
        prepend-icon=""
        color="primaryDark"
        variant="outlined"
        density="compact"
        :placeholder="placeholder"
      />
    </div>
  </label>
</template>
