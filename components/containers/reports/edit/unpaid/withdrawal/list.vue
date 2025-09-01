<script setup lang="ts">
import type { PersistedUnpaidItem } from '@/components/containers/reports/edit/unpaid/types'
import dayjs from 'dayjs'

const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { unpaidDebits } = storeToRefs(unpaidWithdrawalStore)
const { fetchUnpaidForWithdrawal, executeWithdrawal, updateActualAmount } =
  unpaidWithdrawalStore

const { handleApiError } = useApiErrorHandling()
const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const { showError } = snackbarStore

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

onMounted(async () => {
  await fetchUnpaidDetail()
})

const fetchUnpaidDetail = async () => {
  loading.value = true
  try {
    const params = {
      orderId: Number(orderId),
    }
    await fetchUnpaidForWithdrawal(params)
  } catch (error) {
    handleApiError(error, 'データの取得に失敗しました。')
  } finally {
    loading.value = false
  }
}

// 引き去り処理の実行
const handleExecuteWithdrawal = async () => {
  try {
    const params = {
      orderId: Number(orderId),
      withdrawalDate: `${year}-${month}-01`,
    }
    // 当月以前の編集対象が1件もない場合は実行しない
    const hasEditable = unpaidDebits.value.some((u) =>
      hasUnpaidUpToSelectedMonth(u.createdAt)
    )
    if (!hasEditable) {
      showError('当月以前の未払いデータがありません。')
      return
    }
    await executeWithdrawal(params)
    showSuccess('引き去り処理が完了しました。')
    // データを再取得
    await fetchUnpaidDetail()
  } catch (error) {
    handleApiError(error, '引き去り処理に失敗しました。')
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
const convertPersistedToUnpaidItem = computed<PersistedUnpaidItem[]>(() => {
  return unpaidDebits.value.map((unpaidDebit) => ({
    id: unpaidDebit.id,
    payeeName: unpaidDebit.payee.name,
    expectedAmount: unpaidDebit.expectedAmount,
    actualAmount: unpaidDebit.actualAmount,
    payeeId: unpaidDebit.payee.id,
    categoryId: unpaidDebit.categoryId,
    dueDate: unpaidDebit.dueDate,
    reason: unpaidDebit.reason,
    isEditable: hasUnpaidUpToSelectedMonth(unpaidDebit.createdAt),
    orderId: unpaidDebit.order.id,
    orderCode: unpaidDebit.order.code,
    orderName: unpaidDebit.order.name,
    createdAt: unpaidDebit.createdAt,
    updatedAt: unpaidDebit.updatedAt,
  }))
})
</script>

<template>
  <UiReportsEditUnpaidWithdrawalList
    :items="convertPersistedToUnpaidItem"
    :loading="loading"
    @update-actual-amount="updateActualAmount"
    @submit="handleExecuteWithdrawal"
  />
</template>
