<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchStockList()
  fetching.value = false
})

const stockStore = useStockStore()
const { fetchStocks } = stockStore
const { stocks } = storeToRefs(stockStore)

const fetchStockList = async () => {
  try {
    await fetchStocks()
  } catch (error) {
    handleApiError(error, '在庫データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiStockImportsTable :items="stocks" :loading="fetching" />
</template>
