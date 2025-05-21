<script setup lang="ts">
interface Props {
  minValue: string | number
  maxValue: string | number
  label: string
  tooltip?: string
}

const props = withDefaults(defineProps<Props>(), {
  minValue: '',
  maxValue: '',
  tooltip: '',
})

const emit = defineEmits(['update:minValue', 'update:maxValue'])

// リアクティブな内部状態
const minValueLocal = computed({
  get: () => props.minValue,
  set: (val) => emit('update:minValue', val),
})

const maxValueLocal = computed({
  get: () => props.maxValue,
  set: (val) => emit('update:maxValue', val),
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
    <div class="flex gap-2 items-center">
      <v-text-field
        v-model="minValueLocal"
        bg-color="white"
        variant="outlined"
        type="number"
        prefix="¥"
        density="compact"
      >
        <template #append>
          <span>
            円
            <span class="ml-2">〜</span>
          </span>
        </template>
      </v-text-field>
      <v-text-field
        v-model="maxValueLocal"
        bg-color="white"
        variant="outlined"
        type="number"
        prefix="¥"
        density="compact"
      >
        <template #append>
          <span>円</span>
        </template>
      </v-text-field>
    </div>
  </label>
</template>
