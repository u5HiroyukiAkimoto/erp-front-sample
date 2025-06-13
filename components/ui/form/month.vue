<script setup lang="ts">
import { computed } from 'vue'
import dayjs from 'dayjs'
/**
 * NOTE:
 * Vuetifyでは月選択のコンポーネントがないため、VueDatePickerを利用
 * https://vue3datepicker.com/
 */
import VueDatePicker from '@vuepic/vue-datepicker'

interface Props {
  label: string
  tooltip?: string
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM',
})

const modelValue = defineModel<Date | string | null>()

// VueDatePicker とのバインド用 computed プロパティ
const datePickerModel = computed({
  get: () => {
    if (modelValue.value) {
      // modelValue.value が Date オブジェクトか、パース可能な文字列 (YYYY/MM など) であることを期待
      const date = dayjs(modelValue.value)
      if (date.isValid()) {
        return { month: date.month(), year: date.year() }
      }
    }
    return null
  },
  set: (newValue: { month: number; year: number } | null) => {
    if (
      newValue &&
      typeof newValue.month === 'number' &&
      typeof newValue.year === 'number'
    ) {
      // Date オブジェクトとして modelValue を更新 (その月の1日とする)
      modelValue.value = dayjs()
        .year(newValue.year)
        .month(newValue.month)
        .date(1)
        .startOf('month')
        .toDate()
    } else {
      modelValue.value = null
    }
  },
})
</script>

<template>
  <label class="text-gray text-sm w-full">
    <span>{{ props.label }}</span>
    <v-tooltip v-if="props.tooltip" location="top" :text="props.tooltip">
      <template #activator="{ props: tooltipProps }">
        <font-awesome-icon
          v-bind="tooltipProps"
          :icon="['fas', 'question-circle']"
          class="text-gray-400 ml-1 hover:text-gray-600"
        />
      </template>
    </v-tooltip>

    <!-- vue3datepicker を月選択モードで利用 -->
    <VueDatePicker
      v-model="datePickerModel"
      month-picker
      :placeholder
      auto-apply
      locale="ja"
      :clearable="true"
      format="yyyy/MM"
      :enable-time-picker="false"
      hide-input-icon
    />
  </label>
</template>

<style scoped>
:deep(.dp__input) {
  @apply w-full text-gray-800 border !border-gray-400 py-1.5 pb-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500;
}
</style>
