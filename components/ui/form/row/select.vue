<script setup lang="ts">
interface Props {
  items: {
    label: string
    value: string | number | boolean | null
  }[]
  label: string
  tooltip?: string
  required?: boolean
  appendText?: string
  readonly?: boolean
  isEditable?: boolean
}

// eslint-disable-next-line no-unused-vars
const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  required: false,
  appendText: '',
  readonly: false,
  isEditable: true,
})

const { required } = toRefs(props)
const modelValue = defineModel<string | number | boolean | null>()
</script>

<template>
  <div class="text-sm grid grid-cols-3 items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full"
    >
      <div class="flex items-center bg-gray-200">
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
      </div>

      <font-awesome-icon
        v-if="required"
        :icon="['fas', 'asterisk']"
        class="text-xs text-red-500"
      />
    </div>
    <template v-if="isEditable">
      <v-select
        v-model="modelValue"
        :items="items"
        item-title="label"
        item-value="value"
        class="px-2 mt-4 col-span-2"
        color="primaryDark"
        bg-color="white"
        variant="outlined"
        density="compact"
        :readonly
      />
    </template>

    <template v-else>
      <span class="p-2 text-gray-700">
        {{ modelValue }}
      </span>
    </template>
  </div>
</template>
