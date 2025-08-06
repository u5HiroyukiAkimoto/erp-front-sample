<script setup lang="ts">
import dayjs from 'dayjs'
/**
 * NOTE:
 * Vuetifyでは月選択のコンポーネントがないため、VueDatePickerを利用
 * https://vue3datepicker.com/
 */
import VueDatePicker from '@vuepic/vue-datepicker'

type Props = {
  label?: string
  tooltip?: string
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  label: '期間',
  tooltip: '',
  placeholder: '開始月 YYYY/MM',
})

const modelValue = defineModel<Date | null>()

// VueDatePicker とのバインド用 computed プロパティ
const monthPickerModel = computed({
  get: () => {
    if (modelValue.value) {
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
      // 選択された月の1日をセットして親に通知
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
  <div class="month-select-container">
    <label class="text-gray text-sm w-full">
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

      <div class="flex items-center gap-2">
        <!-- 開始月 -->
        <div class="flex-1">
          <VueDatePicker
            v-model="monthPickerModel"
            month-picker
            :placeholder="placeholder"
            auto-apply
            locale="ja"
            :clearable="true"
            format="yyyy/MM"
            :enable-time-picker="false"
            hide-input-icon
          />
        </div>
      </div>
    </label>
  </div>
</template>

<style scoped>
.month-select-container {
  width: 100%;
}

:deep(.dp__input) {
  width: 100%;
  color: #1f2937;
  border: 1px solid #9ca3af !important;
  padding: 6px 12px 8px;
  border-radius: 4px;
  outline: none;
}

:deep(.dp__input:focus) {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>
