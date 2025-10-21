<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '原価付替',
      to: '/orders/merge',
    },
    {
      title: '取り込み先選択',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const orderMergeStore = useOrderMergeStore()
const { fetchOrders, fetchSourceOrder, initOrder } = orderMergeStore
const { sourceOrder } = storeToRefs(orderMergeStore)

const fetching = ref(false)

const route = useRoute()
const sourceOrderId = computed(() => route.params.sourceOrderId as string)

onMounted(async () => {
  await Promise.all([
    await initOrder(),
    await fetchOrderList(),
    await fetchSourceOrder(sourceOrderId.value),
  ])
})

const fetchOrderList = async () => {
  fetching.value = true
  try {
    await fetchOrders(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>
<template>
  <UiLoading :is-fetching="fetching" />
  <div class="mb-10">
    <v-card class="mb-4">
      <v-card-item>
        <v-card-title class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            {{ sourceOrder?.code }} の詳細
          </span>
        </v-card-title>

        <div class="mb-4">
          <ContainersOrdersMergeTransactionsSourceTable />
        </div>
      </v-card-item>
    </v-card>
  </div>

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          付け替え先のオーダー選択
        </span>
      </v-card-title>
      <div class="mb-4">
        <ContainersOrdersSearch v-model="fetching" />
      </div>
      <div class="mb-4">
        <v-alert
          text="付け替え先のオーダーを選択してください。"
          type="warning"
          variant="tonal"
        />

        <ContainersOrdersMergeTable :fetching />
      </div>
    </v-card-item>
  </v-card>
</template>
