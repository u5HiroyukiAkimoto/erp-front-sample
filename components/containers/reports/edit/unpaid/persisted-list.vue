<script setup lang="ts">
import type { PersistedUnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

const unpaidStore = useUnpaidStore()
const { currentMonthUnpaidList, otherMonthUnpaidList } =
  storeToRefs(unpaidStore)
const { fetchUnpaidDebits } = unpaidStore

const unpaidEditStore = useUnpaidEditStore()
const { addRegisteredUnpaidItem } = unpaidEditStore

const { handleApiError } = useApiErrorHandling()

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
  if (currentMonthUnpaidList.value.length > 0) {
    const registItems = currentMonthUnpaidList.value.map((obj) => {
      return {
        payeeId: obj.payee.id,
        expectedAmount: obj.expectedAmount,
        categoryId: obj.categoryId,
        dueDate: obj.dueDate,
        reason: obj.reason,
        isEditable: true as const,
      }
    })
    addRegisteredUnpaidItem(registItems)
  }
  loading.value = false
})

const fetchUnpaidDetail = async () => {
  try {
    const params = {
      orderId: Number(orderId),
      date: `${year}-${month}-01`, // YYYY-MM-DD形式で渡す
    }
    await fetchUnpaidDebits(params)
  } catch (error) {
    handleApiError(error, 'データの取得に失敗しました。')
  }
}

// 永続化データをUI表示用に変換
const convertPersistedToUnpaidItem = computed<PersistedUnpaidItem[]>(() => {
  return otherMonthUnpaidList.value.map((unpaidDebit) => ({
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
  <UiReportsEditUnpaidPersistedList
    :items="convertPersistedToUnpaidItem"
    :loading="loading"
    page-headline="既存の未払い"
  />
</template>
