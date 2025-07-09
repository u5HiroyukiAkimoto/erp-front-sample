<script setup lang="ts">
type Option = {
  value: string
  label: string
  icon: string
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
const modelValue = defineModel<string[]>()
const rules = [
  (value: string[]) => {
    return required.value ? value.length > 0 || '必須項目です' : true
  },
]
</script>

<template>
  <div class="text-sm items-start !border-gray grid grid-cols-6">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 h-full col-span-2 lg:col-span-1"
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

    <div
      v-if="isEditable"
      class="px-2 mt-4 col-span-4 lg:col-span-5 flex flex-wrap items-center"
    >
      <v-checkbox-btn
        v-for="option in options"
        :key="option.value"
        v-model="modelValue"
        :value="option.value"
        class="text-nowrap"
        :disabled="!option.active"
        color="primaryDark"
        density="compact"
        :append-icon="option.icon"
        :rules
      >
        <template #label>
          <v-icon :icon="option.icon" color="primaryDark" size="small" />
          <span
            class="text-nowrap"
            :class="{
              'line-through opacity-60': !option.active,
            }"
          >
            {{ option.label }}
          </span>
        </template>
      </v-checkbox-btn>

      <slot />
    </div>

    <div
      v-else
      class="px-2 mt-4 col-span-4 lg:col-span-5 flex flex-wrap items-center"
    >
      <v-checkbox-btn
        v-for="option in options"
        :key="option.value"
        v-model="modelValue"
        :value="option.value"
        class="text-nowrap"
        :disabled="true"
        color="primaryDark"
        density="compact"
        :append-icon="option.icon"
        :rules
      >
        <template #label>
          <v-icon :icon="option.icon" color="primaryDark" size="small" />
          <span class="text-nowrap">
            {{ option.label }}
          </span>
        </template>
      </v-checkbox-btn>

      <slot />
    </div>
  </div>
</template>
