<script setup lang="ts">
import type { OrderOption } from '@/components/containers/transactions/types'

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)
const { resetOrder, postOrder, putOrder } = orderEditStore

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
  resetOrder()
  fetching.value = true
  await fetchOrderList()
  fetching.value = false
})

const route = useRoute()
const id = Number(route.params.id)

const isNewPage = computed(() => route.name === 'orders-new')
const onSubmit = async () => {
  fetching.value = true
  try {
    if (isNewPage.value) {
      await postOrder()
      navigateTo({ name: 'orders' })
      return
    }

    await putOrder(id)
    navigateTo({ name: 'orders-id', params: { id } })
  } catch (err) {
    handleApiError(err, 'オーダーの保存に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'orders' })
    return
  }
  navigateTo({ name: 'orders-id', params: { id } })
}
</script>

<template>
  <UiOrdersEditForm
    v-model="order"
    :orders="ordersList"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
