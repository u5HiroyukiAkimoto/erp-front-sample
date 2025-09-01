<script setup lang="ts">
import type { PersistedUnpaidWithdrawalItem } from '@/components/containers/reports/edit/unpaid/withdrawal/types'
import dayjs from 'dayjs'

const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { unpaidDebits } = storeToRefs(unpaidWithdrawalStore)
const { fetchUnpaidForWithdrawal, updateActualAmount, updateReason } = unpaidWithdrawalStore

const { handleApiError } = useApiErrorHandling()
// 成功/エラーのトーストは本画面では未使用

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

onMounted(async () => {
  loading.value = true
  await fetchUnpaidDetail()
  loading.value = false
})

const fetchUnpaidDetail = async () => {
  try {
    const params = {
      orderId: Number(orderId),
    }
    await fetchUnpaidForWithdrawal(params)
  } catch (error) {
    handleApiError(error, 'データの取得に失敗しました。')
  }
}

// 当月以前に作成された未払金があるかどうかをチェック
const hasUnpaidUpToSelectedMonth = (createdAt: string): boolean => {
  const targetMonthStart = dayjs(`${year}-${month}-01`)
  const d = dayjs(createdAt)
  if (!d.isValid()) return false
  return (
    d.isSame(targetMonthStart.subtract(1, 'month'), 'month') ||
    d.isBefore(targetMonthStart.subtract(1, 'month'), 'month')
  )
}

// 永続化データをUI表示用に変換
const convertPersistedToUnpaidItem = computed<PersistedUnpaidWithdrawalItem[]>(
  () => {
    return unpaidDebits.value.map((unpaidDebit) => ({
      ...unpaidDebit,
      isEditable: hasUnpaidUpToSelectedMonth(unpaidDebit.createdAt),
    }))
  }
)
</script>

<template>
  <UiReportsEditUnpaidWithdrawalList
    :loading
    :items="convertPersistedToUnpaidItem"
    @update-actual-amount="updateActualAmount"
    @update-reason="updateReason"
  />
</template>
