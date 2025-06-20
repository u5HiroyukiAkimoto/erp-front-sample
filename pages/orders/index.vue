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

onMounted(async () => {
  await fetchOrderList()
})

const orderStore = useOrderStore()
const { fetchOrders } = orderStore
const fetching = ref(false)
const fetchOrderList = async () => {
  fetching.value = true
  const departmentId = 1 // FIXME:仮の部署ID、必要に応じて変更
  try {
    await fetchOrders(departmentId)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>
<template>
  <v-overlay
    v-model="fetching"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>

  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <div class="mb-4">
    <ContainersOrdersSearch />
  </div>
  <div class="mb-4">
    <ContainersOrdersTable :fetching />
  </div>
</template>
