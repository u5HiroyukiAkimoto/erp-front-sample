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

const convertToUiOrdersTableItem = computed<TableDisplayOrder[]>(() =>
  orders.value.map((item: OrderData) => {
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
)

const BASE_PER_PAGE = 25

const route = useRoute()
const isSelectTargetOrderPage = computed(
  () => route.name === 'orders-merge-source_order_id'
)
const router = useRouter()
const onClickRow = (id: number | string) => {
  if (isSelectTargetOrderPage.value) {
    const sourceOrderId = route.params.source_order_id
    router.push(`/orders/merge/${sourceOrderId}/${id}`)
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
