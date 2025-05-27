<script setup lang="ts">
interface Props {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
}

const props = defineProps<Props>()
const { tooltip = '', label, placeholder = 'YYYY/MM/DD', required } = props

const modelValue = defineModel<string>()
</script>

<template>
  <div class="text-sm flex items-center !border-gray">
    <div
      class="flex items-center justify-between gap-4 bg-gray-200 px-4 py-5 w-56 h-full"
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
    <v-locale-provider locale="ja">
      <v-date-input
        v-model="modelValue"
        class="p-2 flex-grow"
        color="primaryDark"
        bg-color="white"
        variant="outlined"
        density="compact"
        :placeholder="placeholder"
      />
    </v-locale-provider>
  </div>
</template>
<style scoped>
:deep(.v-input__details) {
  display: none; /* エラーメッセージ非表示 */
}
</style>
