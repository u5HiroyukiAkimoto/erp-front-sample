<script setup lang="ts">
import dayjs from 'dayjs'
const reportEditStore = useReportEditStore()
const {
  sourceRecords,
  hasSourceRecords,
  hasCompletedSourceRecords,
  hasProcessedRecords,
} = storeToRefs(reportEditStore)

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

// 当月判定
const { isCurrentMonth } = useCurrentMonthValidation()
const isCurrentMonthData = computed(() => isCurrentMonth(year, month))

const inspectionSourceRecord = computed(() => sourceRecords.value[0])
const hasSalesAmount = computed(() => {
  const record = inspectionSourceRecord.value
  if (!record) return false
  return Number(record.salesAmount ?? 0) > 0
})
const hasCostAccumulations = computed(() => {
  const record = inspectionSourceRecord.value
  if (!record) return false
  const outsourcing = Number(record.outsourcingCumulative ?? 0)
  const material = Number(record.materialCumulative ?? 0)
  return outsourcing > 0 && material > 0
})

// UI コンポーネント用のリンク
const inspectionTo = computed(
  () => `/reports/${orderId}/${year}/${month}/inspection/edit`
)
const unpaidTo = computed(
  () => `/reports/${orderId}/${year}/${month}/unpaid/edit`
)

/**
 * 仕掛は以下のいずれかで不可
 * 1. 元レコードが無い
 * 2. 元レコードの検収が完了している
 */
const disabledInspection = computed(
  () =>
    !hasSourceRecords.value ||
    hasCompletedSourceRecords.value ||
    !hasSalesAmount.value ||
    !hasCostAccumulations.value
)

const tooltipTextInspection = computed(() => {
  if (hasCompletedSourceRecords.value)
    return '検収（仕掛処理）は既に完了しているため、仕掛処理はできません。'

  const messages: string[] = []
  if (!hasSalesAmount.value)
    messages.push('売上が発生していないため、仕掛処理はできません。')
  if (!hasCostAccumulations.value)
    messages.push(
      '外注費および材料費の累計が発生していないため、仕掛処理はできません。'
    )

  return messages.join('\n')
})

// 仕掛のツールチップは元レコードがある前提で、制御条件未満の場合に表示
const showTooltipInspection = computed(() => {
  if (!hasSourceRecords.value) return false
  return tooltipTextInspection.value.length > 0
})

/**
 * 未払は以下のいずれかで不可
 * 1. 元レコードが無い
 * 2. 元レコードの検収が完了していない
 * 3. 仕掛でできた（仕掛後）レコードが存在する
 */
const disabledUnpaid = computed(
  () =>
    !hasSourceRecords.value ||
    !hasCompletedSourceRecords.value ||
    hasProcessedRecords.value
)
// ツールチップは元レコードがある前提で、未完了 or 仕掛後レコード存在時に表示
const showTooltipUnpaid = computed(() => {
  if (!hasSourceRecords.value) return false
  return !hasCompletedSourceRecords.value || hasProcessedRecords.value
})

const tooltipTextUnpaid = computed(() => {
  if (hasProcessedRecords.value)
    return '仕掛でできたレコードが存在するため、未払処理はできません。'
  if (!hasCompletedSourceRecords.value)
    return '検収（仕掛処理）が完了していないため、未払処理はできません。先に「仕掛処理をする」を完了してください。'
  return ''
})
</script>

<template>
  <div v-if="isCurrentMonthData">
    <UiReportsEditProcessButtons
      :inspection-to="inspectionTo"
      :unpaid-to="unpaidTo"
      :disabled-inspection="disabledInspection"
      :disabled-unpaid="disabledUnpaid"
      :show-tooltip-inspection="showTooltipInspection"
      :tooltip-text-inspection="tooltipTextInspection"
      :show-tooltip-unpaid="showTooltipUnpaid"
      :tooltip-text-unpaid="tooltipTextUnpaid"
    />
  </div>
</template>
