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
  startPlaceholder?: string
  endPlaceholder?: string
}

withDefaults(defineProps<Props>(), {
  label: '期間',
  tooltip: '',
  startPlaceholder: '開始月 YYYY/MM',
  endPlaceholder: '終了月 YYYY/MM',
})

// v-modelのstart用
const startModel = defineModel<string | Date | null>('start', {
  default: null,
})

// v-modelのend用
const endModel = defineModel<string | Date | null>('end', {
  default: null,
})

// VueDatePicker とのバインド用 computed プロパティ（開始月）
const startDatePickerModel = computed({
  get: () => {
    if (startModel.value) {
      const date = dayjs(startModel.value)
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
      // 選択された月の1日をセット
      startModel.value = dayjs()
        .year(newValue.year)
        .month(newValue.month)
        .date(1)
        .startOf('month')
        .toDate()
    } else {
      startModel.value = null
    }
  },
})

// VueDatePicker とのバインド用 computed プロパティ（終了月）
const endDatePickerModel = computed({
  get: () => {
    if (endModel.value) {
      const date = dayjs(endModel.value)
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
      // 選択された月の末日をセット
      endModel.value = dayjs()
        .year(newValue.year)
        .month(newValue.month)
        .endOf('month')
        .toDate()
    } else {
      endModel.value = null
    }
  },
})
</script>

<template>
  <div class="month-range-container">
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

      <div class="flex items-center gap-2 mt-1">
        <!-- 開始月 -->
        <div class="flex-1">
          <VueDatePicker
            v-model="startDatePickerModel"
            month-picker
            :placeholder="startPlaceholder"
            auto-apply
            locale="ja"
            :clearable="true"
            format="yyyy/MM"
            :enable-time-picker="false"
            hide-input-icon
          />
        </div>

        <!-- 区切り文字 -->
        <span class="text-gray-500 px-2">〜</span>

        <!-- 終了月 -->
        <div class="flex-1">
          <VueDatePicker
            v-model="endDatePickerModel"
            month-picker
            :placeholder="endPlaceholder"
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
.month-range-container {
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
