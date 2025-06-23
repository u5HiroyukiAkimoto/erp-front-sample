<script setup lang="ts">
import type { OrderOption } from '@/components/containers/transactions/types'

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)

const orderStore = useOrderStore()
const { fetchOrders } = orderStore
const { orders } = storeToRefs(orderStore)

const { handleApiError } = useApiErrorHandling()

const ordersList = computed<OrderOption[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: order.code,
  }))
})

const fetchOrderList = async () => {
  const departmentId = 1 // FIXME:仮の部署ID、必要に応じて変更
  try {
    await fetchOrders(departmentId)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}

const fetching = defineModel<boolean>({
  default: false,
})

onMounted(async () => {
  fetching.value = true
  await fetchOrderList()
  fetching.value = false
})

const onSubmit = async () => {}

const route = useRoute()
const onClickCancel = () => {
  navigateTo(`/orders/${route.params.id}`)
}
const onClickToEditPage = () => {
  navigateTo(`/orders/${route.params.id}/edit`)
}
const isIndexPage = computed(() => route.name === 'orders-id')
</script>

<template>
  <template v-if="isIndexPage">
    <UiOrdersEditDisplay :items="order" @to-edit-page="onClickToEditPage" />
  </template>

  <template v-else>
    <UiOrdersEditForm
      v-model="order"
      :orders="ordersList"
      @submit="onSubmit"
      @cancel="onClickCancel"
    />
  </template>
</template>
