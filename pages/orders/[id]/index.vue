<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDの詳細',
      to: '',
    },
  ],
})

const route = useRoute()
const orderId = Number(route.params.id)

onMounted(async () => {
  resetOrder()
  await fetchOrderById()
})

const { handleApiError } = useApiErrorHandling()

const orderStore = useOrderEditStore()
const { getOrderById, resetOrder } = orderStore
const fetching = ref(false)

const fetchOrderById = async () => {
  fetching.value = true
  try {
    await getOrderById(orderId)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const childComponentsFetching = ref(false)
const isSubmitting = computed(
  () => childComponentsFetching.value || fetching.value
)
</script>

<template>
  <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          選択したオーダーID詳細
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersOrdersEditForm v-model="childComponentsFetching" />
      </div>

      <div class="mb-4">
        <ContainersOrdersEditTable />
      </div>
      <ContainersOrdersEditResult search-result-type="all" />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/orders">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
