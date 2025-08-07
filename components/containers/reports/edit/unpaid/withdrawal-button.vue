<script setup lang="ts">
import dayjs from 'dayjs'

const route = useRoute()
const orderId = route.params.order_id as string

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = (route.params.year as string) || dayjs().year().toString()
const month = (route.params.month as string) || dayjs().month().toString()

const unpaidStore = useUnpaidStore()
const { unpaidDebits } = storeToRefs(unpaidStore)
// 当月以前の未払金があるかどうかをチェック
// ex. 2025年3月の場合、2025年2月以前の未払金があるかどうかを確認
const hasUnpaidDebits = computed(() => {
  return unpaidDebits.value.some((debit) => {
    const debitDate = dayjs(debit.dueDate)
    const currentMonth = dayjs(`${year}-${month}-01`)
    return debitDate.isBefore(currentMonth, 'month')
  })
})
</script>

<template>
  <v-btn
    color="primaryDark"
    variant="elevated"
    prepend-icon="mdi-hammer-wrench"
    :to="`/reports/${orderId}/${year}/${month}/unpaid/withdrawal`"
    :disabled="!hasUnpaidDebits"
  >
    引き去り処理をする
  </v-btn>
</template>
