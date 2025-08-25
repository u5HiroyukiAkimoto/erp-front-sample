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
// 当月以前の未払金があるかどうかをチェック
// ex. 現在が2025年3月の場合、2025年1月以前の未払金があるかどうかを確認
const hasUnpaidDebits = computed(() => {
  return unpaidDebits.value.some((debit) => {
    const debitDate = dayjs(debit.dueDate)
    return debitDate.isBefore(dayjs(`${year}-${month}-01`), 'month')
  })
})
</script>

<template>
  <div v-if="isCurrentMonthData">
    <v-tooltip
      v-if="!hasUnpaidDebits"
      text="当月以前の未払金がないため、引き去り処理は実行できません。"
      location="top"
    >
      <template #activator="{ props }">
        <div v-bind="props" style="display: inline-block">
          <v-btn
            color="primaryDark"
            variant="elevated"
            prepend-icon="mdi-hammer-wrench"
            :disabled="!hasUnpaidDebits"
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
