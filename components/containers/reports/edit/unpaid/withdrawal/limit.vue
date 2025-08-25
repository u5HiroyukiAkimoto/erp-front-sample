<script setup lang="ts">
interface Props {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

// ストアから直接値を取得
const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { withdrawalLimit, totalWithdrawalAmount } = storeToRefs(
  unpaidWithdrawalStore
)

// 上限金額に対する使用率を計算
const usagePercentage = computed(() => {
  if (!withdrawalLimit.value || withdrawalLimit.value === 0) return 0
  return Math.round((totalWithdrawalAmount.value / withdrawalLimit.value) * 100)
})

// 使用率に応じた色を決定
const progressColor = computed(() => {
  const percentage = usagePercentage.value
  if (percentage >= 90) return 'error'
  if (percentage >= 70) return 'warning'
  return 'success'
})

// 残り利用可能金額
const remainingAmount = computed(() => {
  if (!withdrawalLimit.value) return 0
  return Math.max(0, withdrawalLimit.value - totalWithdrawalAmount.value)
})
</script>

<template>
  <UiReportsEditUnpaidWithdrawalLimit
    :loading="loading"
    :withdrawal-limit="withdrawalLimit"
    :total-withdrawal-amount="totalWithdrawalAmount"
    :usage-percentage="usagePercentage"
    :remaining-amount="remainingAmount"
    :progress-color="progressColor"
  />
</template>
