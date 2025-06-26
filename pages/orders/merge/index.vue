<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '原価付替',
      to: '/orders/merge',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const orderMergeStore = useOrderMergeStore()
const { fetchOrders } = orderMergeStore

const fetching = ref(false)

onMounted(async () => {
  await fetchOrderList()
})

const fetchOrderList = async () => {
  fetching.value = true
  try {
    // クエリパラメータがあればそれを渡す
    await fetchOrders(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>
<template>
  <div class="mb-4">
    <ContainersOrdersSearch v-model="fetching" />
  </div>
  <div class="mb-4">
    <v-alert
      text="付け替えたいオーダーを選択してください。"
      type="warning"
      variant="tonal"
    />

    <ContainersOrdersMergeTable :fetching />
  </div>
</template>
