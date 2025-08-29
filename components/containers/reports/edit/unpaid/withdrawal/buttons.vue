<script setup lang="ts">
import dayjs from 'dayjs'

const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { unpaidDebits } = storeToRefs(unpaidWithdrawalStore)
const { fetchUnpaidForWithdrawal, executeWithdrawal } = unpaidWithdrawalStore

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

const isEditable = computed(() => {
  return unpaidDebits.value.some((unpaidDebit) =>
    hasUnpaidUpToSelectedMonth(unpaidDebit.dueDate)
  )
})

const onCancel = () => {
  const route = useRoute()
  const year = route.params.year as string
  const month = route.params.month as string
  const orderId = route.params.order_id as string
  navigateTo(`/reports/${orderId}/${year}/${month}`)
}

const onSubmit = async () => {
  // UI無効化に加え、コンテナ層でも二重ガードして呼び出しを抑止
  if (!isEditable.value) {
    showError('当月以前の未払いデータがありません。')
    return
  }
  await handleExecuteWithdrawal()
}
</script>

<template>
  <UiReportsEditUnpaidWithdrawalButtons
    :is-editable="isEditable"
    :loading="loading"
    @cancel="onCancel"
    @submit="onSubmit"
  />
</template>
