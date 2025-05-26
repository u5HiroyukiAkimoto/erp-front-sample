<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  appendText?: string
}

const props = defineProps<Props>()
const {
  tooltip = '',
  label,
  placeholder = '',
  required,
  appendText = '',
} = props

// defineModelを使用して双方向バインディングを実装
const modelValue = defineModel<string | number>()
</script>

<template>
  <label class="text-sm flex items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 w-56"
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

    <v-text-field
      v-model="modelValue"
      class="p-2"
      color="primaryDark"
      bg-color="white"
      variant="outlined"
      density="compact"
      :placeholder="placeholder"
    >
      <template v-if="appendText" #append>
        <font-awesome-icon
          :icon="['fas', 'pencil-alt']"
          class="text-gray-400"
        />
      </template>
    </v-text-field>
  </label>
</template>
<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}
</style>
