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
      siteCode: 'サイトIDXXX', // FIXME: APIで用意してもらう
      projectName: item.projectName,
      SupplierName: 'クライアントXXX', // FIXME: APIで用意してもらう
      name: item.name,
      creditsCount: '', // FIXME: APIで用意してもらう
      debitsCount: '', // FIXME: APIで用意してもらう
    }
  })
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (sourceOrderId: number | string) => {
  router.push(`/orders/merge/${sourceOrderId}`)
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
