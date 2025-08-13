<script setup lang="ts">
import { getInitialInventoriesSearchData } from '~/stores/inventory-withdrawals'
import type { SearchConditions } from '~/components/containers/inventory-withdrawals/types/search'
import { useInventorySearchQuery } from '~/composables/inventory-withdrawals/use-search-query'

const searchConditions = ref<SearchConditions>({
  recordingStart: '',
  recordingEnd: '',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams } =
  useInventorySearchQuery()

onMounted(async () => {
  setSearchConditionsFromQuery(
    router.currentRoute.value.query,
    searchConditions
  )

  const initial = getInitialInventoriesSearchData()
  if (!searchConditions.value.recordingStart) {
    searchConditions.value.recordingStart = initial.recordingStart
  }
  if (!searchConditions.value.recordingEnd) {
    searchConditions.value.recordingEnd = initial.recordingEnd
  }
})

const inventoryStore = useInventoryStore()
const { fetchInventoriesFromSearch } = inventoryStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const reFetchInventories = async () => {
  try {
    fetching.value = true
    await fetchInventoriesFromSearch(searchConditions.value)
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
  await reFetchInventories()
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <UiInventoryWithdrawalsSearch
      v-model="searchConditions"
      @submit="onSearch"
    />
  </div>
</template>
