<script setup lang="ts">
import type { PersistedUnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { unpaidDebits, selectedItems } = storeToRefs(unpaidWithdrawalStore)
const {
  fetchUnpaidForWithdrawal,
  executeWithdrawal,
  toggleSelection,
  toggleAllSelection,
} = unpaidWithdrawalStore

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
    const result = await executeWithdrawal(params)
    showSuccess(result.message)

    // データを再取得
    await fetchUnpaidDetail()
  } catch (error) {
    handleApiError(error, '引き去り処理に失敗しました。')
  }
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
    isEditable: false as const,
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
    :selected-items="selectedItems"
    @toggle-selection="toggleSelection"
    @toggle-all-selection="toggleAllSelection"
    @execute-withdrawal="handleExecuteWithdrawal"
  />
</template>
