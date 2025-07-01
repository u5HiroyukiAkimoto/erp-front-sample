<script setup lang="ts">
type Items = {
  value: string | number
  title: string
}

type Props = {
  label: string
  items: Items[]
  tooltip?: string
  placeholder?: string
  chips?: boolean
  multiple?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: '',
  chips: false,
  multiple: false,
})

const modelValue = defineModel<string | string[] | number | number[] | null>()
</script>

<template>
  <label class="text-gray text-sm w-full">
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

    <v-autocomplete
      v-model="modelValue"
      :items="items"
      :placeholder="placeholder"
      item-value="value"
      item-title="title"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      hide-details
      :chips
      :multiple
    />
  </label>
</template>
