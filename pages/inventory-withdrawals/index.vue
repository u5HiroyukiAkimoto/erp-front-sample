<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ管理',
      to: '/inventory-withdrawals',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const inventoryStore = useInventoryStore()
const { fetchInventories } = inventoryStore

const fetching = ref(false)

onMounted(async () => {
  await fetchInventoryList()
})

const fetchInventoryList = async () => {
  fetching.value = true
  try {
    // クエリパラメータがあればそれを渡す
    await fetchInventories(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '在庫データの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/inventory-withdrawals/csv">
      CSVデータ登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersInventoryWithdrawalsSearch v-model="fetching" />
  </div>

  <div class="mb-4">
    <ContainersInventoryWithdrawalsTable :fetching="fetching" />
  </div>
</template>
