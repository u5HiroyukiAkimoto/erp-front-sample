<script setup lang="ts">
interface Option {
  value: string | number | boolean
  label: string
}

interface Props {
  label: string
  tooltip?: string
  options: readonly Option[] | Option[]
  required?: boolean
  column?: boolean // ラジオボタンを縦並びにするかどうか
}

const props = defineProps<Props>()
const { tooltip = '', label, options = [], required, column = false } = props

const modelValue = defineModel<string | number | boolean>()
const rules = [
  (value: string | number | boolean | undefined) => {
    return required ? !!value || '必須項目です' : true
  },
]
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

    <div class="px-2 mt-4 col-span-2">
      <v-radio-group
        v-model="modelValue"
        :inline="!column"
        color="primaryDark"
        density="compact"
      >
        <v-radio
          v-for="option in options"
          :key="`${option.value}`"
          :label="option.label"
          :value="option.value"
          class="mr-4"
          :rules
        />
      </v-radio-group>
    </div>
  </div>
</template>
