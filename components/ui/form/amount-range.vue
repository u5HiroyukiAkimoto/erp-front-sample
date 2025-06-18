<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
}

defineProps<Props>()

const minValue = defineModel<string | number | null>('minValue')
const maxValue = defineModel<string | number | null>('maxValue')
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
        v-model="minValue"
        color="primaryDark"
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
        v-model="maxValue"
        color="primaryDark"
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
