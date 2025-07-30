<script setup lang="ts">
type Option = {
  value: string | number | boolean
  label: string
  active?: boolean
}

type Props = {
  label: string
  tooltip?: string
  options: Option[] | readonly Option[]
  required?: boolean
  column?: boolean // ラジオボタンを縦並びにするかどうか
  col?: number // カラム数
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  required: false,
  column: false,
  col: 3,
  fullWidth: false,
})

const { options, required } = toRefs(props)

const modelValue = defineModel<string | number | boolean | null>()
const rules = [
  (value: string | number | boolean | undefined) => {
    return required.value ? !!value || '必須項目です' : true
  },
]
</script>

<template>
  <div
    class="text-sm grid items-center !border-gray"
    :class="fullWidth ? `lg:grid-cols-6 grid-cols-${col}` : `grid-cols-${col}`"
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

    <div class="px-2 mt-4 col-span-2" :class="{ 'lg:col-span-5': fullWidth }">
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
          :disabled="option.active === false"
          class="mr-4"
          :rules
        />
      </v-radio-group>
    </div>
  </div>
</template>
