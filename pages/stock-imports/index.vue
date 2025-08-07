<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '在庫データ管理',
      to: '/stock-imports',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const stockStore = useStockStore()
const { fetchStocks } = stockStore

const fetching = ref(false)

onMounted(async () => {
  await fetchStockList()
})

const fetchStockList = async () => {
  fetching.value = true
  try {
    // クエリパラメータがあればそれを渡す
    await fetchStocks(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '在庫データの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div class="flex justify-end items-center gap-2 mb-4">
    <v-btn color="primaryDark" to="/stock-imports/csv">
      CSVデータ登録
      <v-icon class="ml-1">mdi-plus</v-icon>
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersStockImportsSearch v-model="fetching" />
  </div>

  <div class="mb-4">
    <ContainersStockImportsTable :fetching="fetching" />
  </div>
</template>
