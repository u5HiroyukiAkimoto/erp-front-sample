<script setup lang="ts">
import dayjs from 'dayjs'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

type Props = {
  label: string
  tooltip?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  clearable?: boolean
  teleport?: string | boolean
}

const props = withDefaults(defineProps<Props>(), {
  tooltip: '',
  placeholder: 'YYYY/MM',
  required: false,
  disabled: false,
  clearable: true,
  teleport: 'body',
})

const { required } = toRefs(props)

// 月選択の値を受け取る（選択月の1日を Date として保持）
const modelValue = defineModel<string | Date | null>()

// VueDatePicker（月ピッカー）のバインド用：{month, year} ⇄ Date
const datePickerModel = computed<{ month: number; year: number } | null>({
  get: () => {
    if (!modelValue.value) return null
    const d = dayjs(modelValue.value)
    if (!d.isValid()) return null
    return { month: d.month(), year: d.year() }
  },
  set: (val) => {
    if (!val) {
      modelValue.value = null
      return
    }
    const newDate = dayjs()
      .year(val.year)
      .month(val.month)
      .startOf('month')
      .toDate()
    modelValue.value = newDate
  },
})
</script>

<template>
  <div class="text-sm grid grid-cols-3 items-center !border-gray">
    <!-- ラベル列 -->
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

    <!-- 入力列（2カラム分） -->
    <div class="px-2 col-span-2">
      <VueDatePicker
        v-model="datePickerModel"
        month-picker
        locale="ja"
        :disabled="props.disabled"
        :clearable="props.clearable"
        :enable-time-picker="false"
        :format="'yyyy/MM'"
        :placeholder="props.placeholder"
        hide-input-icon
        auto-apply
        :teleport="props.teleport"
      />
    </div>
  </div>
</template>

<style scoped>
:deep(.dp__input) {
  width: 100%;
  color: #1f2937; /* text-gray-800 */
  border: 1px solid #9ca3af !important; /* border-gray-400 */
  padding: 6px 12px 8px;
  border-radius: 4px;
  outline: none;
}
:deep(.dp__input:focus) {
  outline: 2px solid #3b82f6; /* ring-blue-500 */
  outline-offset: 2px;
}
</style>
