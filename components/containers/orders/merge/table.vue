<script setup lang="ts">
import type {
  OrderData,
  TableDisplayOrder,
} from '@/components/containers/orders/types'

type Props = {
  fetching?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  fetching: false,
})
const { fetching } = toRefs(props)

const orderMergeStore = useOrderMergeStore()
const { orders } = storeToRefs(orderMergeStore)

const orderMergeTransactionStore = useOrderMergeTransactionStore()
const { sourceOrder } = storeToRefs(orderMergeTransactionStore)
const route = useRoute()
const isSelectTargetOrderPage = computed(
  () => route.name === 'orders-merge-source_order_id'
)

const convertToUiOrdersTableItem = computed<TableDisplayOrder[]>(() => {
  // MEMO: 付け替え先選択ページでは、すでに選択されているオーダーを除外する
  const filteredOrders = orders.value.filter((item: OrderData) =>
    isSelectTargetOrderPage.value ? item.id !== sourceOrder.value.id : true
  )

  // TODO: 移行元を選択する場合、入出金レコードが無いオーダーは除外する必要があるか確認する
  return filteredOrders.map((item: OrderData) => {
    return {
      id: item.id,
      code: item.code,
      siteCode: item.siteCode,
      projectName: item.projectName,
      supplierName: item.supplierName,
      name: item.name,
      creditsCount: item.creditsCount ? item.creditsCount.toString() : '-',
      debitsCount: item.debitsCount ? item.debitsCount.toString() : '-',
    }
  })
})

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  if (isSelectTargetOrderPage.value) {
    const sourceOrderId = route.params.source_order_id
    const targetOrderData = orders.value.find(
      (order: OrderData) => order.id === id
    )
    router.push(
      `/orders/merge/${sourceOrderId}/${id}?target_order_code=${targetOrderData?.code}`
    )
    return
  }

  router.push(`/orders/merge/${id}`)
}
</script>

<template>
  <UiOrdersTable
    :items="convertToUiOrdersTableItem"
    :per-page="BASE_PER_PAGE"
    :loading="fetching"
    @click="onClickRow"
  />
</template>
