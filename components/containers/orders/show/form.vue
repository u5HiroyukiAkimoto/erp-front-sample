<script setup lang="ts">
const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)

const route = useRoute()
const orderId = Number(route.params.id)

onMounted(async () => {
  resetOrder()
  await fetchOrderById()
})

const { handleApiError } = useApiErrorHandling()

const orderStore = useOrderEditStore()
const { getOrderById, resetOrder } = orderStore
const isFetching = ref(false)

const fetchOrderById = async () => {
  isFetching.value = true
  try {
    await getOrderById(orderId)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    isFetching.value = false
  }
}

const onClickToEditPage = () => {
  navigateTo(`/orders/${route.params.id}/edit`)
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiOrdersShowDisplay :items="order" @to-edit-page="onClickToEditPage" />
</template>
