<script setup lang="ts">
import { getInitialStocksSearchData } from '@/stores/stock-imports'
import type { SearchConditions } from '@/components/containers/stock-imports/types/search'
import { useStockSearchQuery } from '@/composables/stock-imports/use-search-query'

const searchConditions = ref<SearchConditions>({
  recordingStart: '',
  recordingEnd: '',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams } = useStockSearchQuery()

onMounted(async () => {
  setSearchConditionsFromQuery(
    router.currentRoute.value.query,
    searchConditions
  )

  const initial = getInitialStocksSearchData()
  if (!searchConditions.value.recordingStart) {
    searchConditions.value.recordingStart = initial.recordingStart
  }
  if (!searchConditions.value.recordingEnd) {
    searchConditions.value.recordingEnd = initial.recordingEnd
  }
})

const stockStore = useStockStore()
const { fetchStocksFromSearch } = stockStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const reFetchStocks = async () => {
  try {
    fetching.value = true
    await fetchStocksFromSearch(searchConditions.value)
  } catch (error) {
    handleApiError(error, '在庫データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const queryParams = buildQueryParams(searchConditions.value)
  const newUrl = queryParams
    ? `${router.currentRoute.value.path}?${queryParams}`
    : router.currentRoute.value.path
  router.push(newUrl)
  await reFetchStocks()
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <UiStockImportsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>
