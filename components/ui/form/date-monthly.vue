<script setup lang="ts">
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
      :placeholder="props.placeholder"
      format="yyyy/MM"
      return-value-type="date"
      :picker-props="{ type: 'month' }"
    />
  </label>
</template>
