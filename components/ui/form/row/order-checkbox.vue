<script setup lang="ts">
type Props = {
  label: string
  tooltip?: string
  required?: boolean
  disabled?: boolean
}

const { label, tooltip, required, disabled } = withDefaults(
  defineProps<Props>(),
  {
    tooltip: '',
    required: false,
    disabled: false,
  }
)

// boolean 専用
const modelValue = defineModel<boolean>({
  default: false,
  set(value) {
    return value
  },
})
</script>

<template>
  <div
    class="text-sm grid grid-cols-3 items-center !border-gray"
    :class="{ 'opacity-60 pointer-events-none': disabled }"
  >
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

    <div class="p-2 flex items-center col-span-2">
      <v-checkbox
        v-model="modelValue"
        :true-value="true"
        :false-value="false"
        color="primaryDark"
        density="comfortable"
        hide-details
        :disabled="disabled"
      />
    </div>
  </div>
</template>
