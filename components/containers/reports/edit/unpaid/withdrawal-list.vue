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
      date: `${year}-${month}-01`, // YYYY-MM-DD形式で渡す
    }
    await fetchUnpaidForWithdrawal(params)
  } catch (error) {
    handleApiError(error, 'データの取得に失敗しました。')
  }
}

// 引き去り処理の実行
const handleExecuteWithdrawal = async () => {
  try {
    const params = {
      orderId: Number(orderId),
      withdrawalDate: `${year}-${month}-01`,
    }
    await executeWithdrawal(params)
    showSuccess('引き去り処理が完了しました。')
    // データを再取得
    await fetchUnpaidDetail()
  } catch (error) {
    handleApiError(error, '引き去り処理に失敗しました。')
  }
}

// 当月以前の未払金があるかどうかをチェック
const hasUnpaidUpToSelectedMonth = (dueDate: string): boolean => {
  const targetMonthStart = dayjs(`${year}-${month}-01`)
  const d = dayjs(dueDate)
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
    isEditable: hasUnpaidUpToSelectedMonth(unpaidDebit.dueDate),
    orderId: unpaidDebit.order.id,
    orderCode: unpaidDebit.order.code,
    orderName: unpaidDebit.order.name,
    createdAt: unpaidDebit.createdAt,
    updatedAt: unpaidDebit.updatedAt,
  }))
})

const onCancel = () => {
  const route = useRoute()
  const year = route.params.year as string
  const month = route.params.month as string
  const orderId = route.params.order_id as string
  navigateTo(`/reports/edit/unpaid/${orderId}/${year}/${month}`)
}

const onSubmit = async () => {
  await handleExecuteWithdrawal()
}
</script>

<template>
  <UiReportsEditUnpaidWithdrawalList
    :items="convertPersistedToUnpaidItem"
    :loading="loading"
    @update-actual-amount="updateActualAmount"
    @execute-withdrawal="handleExecuteWithdrawal"
    @cancel="onCancel"
    @submit="onSubmit"
  />
</template>
