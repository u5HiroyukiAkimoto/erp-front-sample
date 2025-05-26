<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  rows?: number
}

const props = defineProps<Props>()
const {
  tooltip = '',
  label,
  placeholder = '',
  required,
  rows = 3, // デフォルトの行数
} = props

// defineModelを使用して双方向バインディングを実装
const modelValue = defineModel<string>()
</script>

<template>
  <div class="text-sm flex items-start !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 w-56 h-full"
    >
      <div class="flex items-center bg-gray-200">
        <span>{{ label }}</span>
        <v-tooltip location="top" :text="tooltip">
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

    <v-textarea
      v-model="modelValue"
      class="p-2 flex-grow"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :placeholder="placeholder"
      :rows="rows"
      auto-grow
    />
  </div>
</template>
<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}

:deep(.v-textarea .v-field__input) {
  min-height: auto;
  padding-top: 8px;
}
</style>
