<script setup lang="ts">
import dayjs from 'dayjs'

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

// 当月判定
const { isCurrentMonth } = useCurrentMonthValidation()
const isCurrentMonthData = computed(() => isCurrentMonth(year, month))

const unpaidStore = useUnpaidStore()
const { unpaidDebits } = storeToRefs(unpaidStore)
// 完成未成（sourceRecords）が完了済みかどうか
const reportEditStore = useReportEditStore()
const { hasCompletedSourceRecords } = storeToRefs(reportEditStore)
// 当月以前に作成された未払金があるかどうかをチェック
// ex. 現在の作業月が2025年3月の場合、2025年1月以前に作成された未払金があるかどうかを確認
const hasUnpaidDebits = computed(() => {
  return unpaidDebits.value.some((debit) => {
    const debitDate = dayjs(debit.createdAt)
    return debitDate.isBefore(dayjs(`${year}-${month}-01`), 'month')
  })
})

// 引き去り処理が可能かどうか（当月以前の未払金があり、かつ sourceRecords が完了済み）
const canWithdraw = computed(
  () => hasUnpaidDebits.value && hasCompletedSourceRecords.value
)

// 無効時のツールチップ文言
const disabledTooltipText = computed(() => {
  if (!hasUnpaidDebits.value)
    return '当月以前に作成された未払金が存在しないため、引き去り処理は実行できません。'
  if (!hasCompletedSourceRecords.value)
    return '完成報告が完了していないため、引き去り処理は実行できません。'
  return ''
})
</script>

<template>
  <div v-if="isCurrentMonthData">
    <v-tooltip v-if="!canWithdraw" :text="disabledTooltipText" location="top">
      <template #activator="{ props }">
        <div v-bind="props" style="display: inline-block">
          <v-btn
            color="primaryDark"
            variant="elevated"
            prepend-icon="mdi-hammer-wrench"
            :disabled="!canWithdraw"
          >
            引き去り処理をする
          </v-btn>
        </div>
      </template>
    </v-tooltip>
    <v-btn
      v-else
      color="primaryDark"
      variant="elevated"
      prepend-icon="mdi-hammer-wrench"
      :to="`/reports/${orderId}/${year}/${month}/unpaid/withdrawal`"
    >
      引き去り処理をする
    </v-btn>
  </div>
</template>
