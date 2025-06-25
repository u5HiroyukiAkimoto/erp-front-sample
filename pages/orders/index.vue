<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const orderStore = useOrderStore()
const { fetchOrders } = orderStore

const fetching = ref(false)

onMounted(async () => {
  await fetchOrderList()
})

const fetchOrderList = async () => {
  fetching.value = true
  const departmentId = 1 // FIXME:仮の部署ID、必要に応じて変更
  try {
    // クエリパラメータがあればそれを渡す
    await fetchOrders(departmentId, router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>
<template>
  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <div class="mb-4">
    fetching: {{ fetching }}
    <ContainersOrdersSearch v-model="fetching" />
  </div>
  <div class="mb-4">
    <ContainersOrdersTable :fetching />
  </div>
</template>
