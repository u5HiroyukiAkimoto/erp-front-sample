<script setup lang="ts">
import type { ExistingUnpaidData } from '@/stores/reports/edit/unpaid/types'
import dayjs from 'dayjs'

const unpaidEditStore = useUnpaidEditStore()
const { unpaidDebits } = storeToRefs(unpaidEditStore)
const { fetchUnpaidDebits } = unpaidEditStore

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
const convertPersistedToUnpaidItem = computed<ExistingUnpaidData[]>(() => {
  const otherUnpaidList = unpaidDebits.value.filter(
    (item) => !dayjs(item.createdAt).isSame(dayjs(), 'month')
  )
  return otherUnpaidList.map((list) => ({
    id: list.id,
    payeeName: list.payeeName,
    expectedAmount: list.expectedAmount,
    actualAmount: list.actualAmount,
    payeeId: list.payeeId,
    categoryId: list.categoryId,
    dueDate: list.dueDate,
    reason: list.reason,
    createdAt: list.createdAt,
    isEditable: true,
  }))
})
</script>

<template>
  <UiReportsEditUnpaidPersistedList
    :items="convertPersistedToUnpaidItem"
    :loading="loading"
  />
</template>
