<script setup lang="ts">
import dayjs from 'dayjs'
const reportEditStore = useReportEditStore()
const { hasSourceRecords, hasCompletedSourceRecords, hasProcessedRecords } =
  storeToRefs(reportEditStore)

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

// 当月判定
const { isCurrentMonth } = useCurrentMonthValidation()
const isCurrentMonthData = computed(() => isCurrentMonth(year, month))

// UI コンポーネント用のリンク
const inspectionTo = computed(
  () => `/reports/${orderId}/${year}/${month}/inspection/edit`
)
const unpaidTo = computed(
  () => `/reports/${orderId}/${year}/${month}/unpaid/edit`
)
</script>

<template>
  <div v-if="isCurrentMonthData">
    <UiReportsEditProcessButtons
      :inspection-to="inspectionTo"
      :unpaid-to="unpaidTo"
      :has-source-records="hasSourceRecords"
      :has-completed-source-records="hasCompletedSourceRecords"
      :has-processed-records="hasProcessedRecords"
    />
  </div>
</template>
