<script setup lang="ts">
type Option = {
  value: string | number
  label: string
  active?: boolean // 活性非活性制御
}

type Props = {
  label: string
  tooltip?: string
  options: readonly Option[]
  required?: boolean
  isEditable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  options: () => [],
  required: false,
  isEditable: true,
})

const { required } = toRefs(props)

// 複数選択可能なので配列で管理
const modelValue = defineModel<string | number[]>()
const rules = [
  (value: string | number[]) => {
    return required.value ? value.length > 0 || '必須項目です' : true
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

    <div v-if="isEditable" class="p-2 flex items-center col-span-2">
      <v-checkbox-btn
        v-for="option in options"
        :key="option.value"
        v-model="modelValue"
        :value="option.value"
        :disabled="!option.active"
        color="primaryDark"
        density="compact"
        :rules
      >
        <template #label>
          <span :class="{ 'line-through opacity-60': !option.active }">
            {{ option.label }}
          </span>
        </template>
      </v-checkbox-btn>

      <slot />
    </div>

    <div v-else class="p-2 flex items-center flex-grow">
      <span v-for="(value, index) in modelValue" :key="index" class="mr-2">
        {{ value }}

        <slot />
      </span>
    </div>
  </div>
</template>
