<script setup lang="ts">
import type { OrderData } from '@/components/containers/orders/types'
import type { SearchOrder } from '@/components/containers/orders/types/search'

type Props = {
  fetching?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  fetching: false,
})
const { fetching } = toRefs(props)

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

const convertToUiOrdersTableItem = computed<SearchOrder[]>(() =>
  orders.value.map((item: OrderData) => {
    return {
      id: item.id,
      siteId: '', // FIXME: APIで用意してもらう
      projectName: item.projectName,
      SupplierName: 'クライアントXXX', // FIXME: APIで用意してもらう
      constructionName: item.name,
      credits: '', // FIXME: APIで用意してもらう
      debits: '', // FIXME: APIで用意してもらう
    }
  })
)

const BASE_PER_PAGE = 25

const router = useRouter()
const onClickRow = (id: number | string) => {
  router.push(`/orders/${id}`)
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
