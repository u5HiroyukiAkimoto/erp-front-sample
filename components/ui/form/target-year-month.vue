<script setup lang="ts">
// type Items = {
//   value: string | number
//   title: string
// }

type Props = {
  label: string
  items: string[]
  type: string
  tooltip?: string
  placeholder?: string
  chips?: boolean
  multiple?: boolean
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'year',
  tooltip: '',
  placeholder: '',
  chips: false,
  multiple: false,
  required: false,
})

const modelValue = defineModel<string | string[] | number | number[] | null>()
</script>

<template>
  <label class="text-gray text-sm w-full">
    <span>{{ label }}</span>
    <font-awesome-icon
      v-if="required"
      :icon="['fas', 'asterisk']"
      class="text-xs text-red-500"
    />
    <v-tooltip v-if="props.tooltip" location="top" :text="tooltip">
      <template #activator="{ props: tooltipProps }">
        <font-awesome-icon
          v-bind="tooltipProps"
          :icon="['fas', 'question-circle']"
          class="text-gray-400 ml-1 hover:text-gray-600"
        />
      </template>
    </v-tooltip>

    <v-select
      v-model="modelValue"
      :items="items"
      item-title="label"
      item-value="value"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
    >
      <template #append>
        <span v-if="type === 'year'">年</span>
        <span v-else>
          月
          <span class="ml-2">計上分</span>
        </span>
      </template>
    </v-select>

    <!-- <v-autocomplete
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
    >
      <template #append>
        <span v-if="type === 'year'">年</span>
        <span v-else>
          月
          <span class="ml-2">計上分</span>
        </span>
      </template>
    </v-autocomplete> -->
  </label>
</template>
