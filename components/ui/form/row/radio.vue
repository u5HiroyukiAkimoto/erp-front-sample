<script setup lang="ts">
type Option = {
  value: string | number | boolean
  label: string
}

type Props = {
  label: string
  tooltip?: string
  options: readonly Option[] | Option[]
  required?: boolean
  column?: boolean // ラジオボタンを縦並びにするかどうか
  isEditable?: boolean // 編集可能かどうか
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  options: () => [],
  required: false,
  column: false,
  isEditable: true,
})
const { label, tooltip, options, required, column, isEditable } = props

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

    <div v-if="isEditable" class="px-2 mt-4 col-span-2">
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

    <div v-else class="px-2">
      <span class="text-gray-700">
        {{ options.find((o) => o.value === modelValue)?.label || '未選択' }}
      </span>
    </div>
  </div>
</template>
