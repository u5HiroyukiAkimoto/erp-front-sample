<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/inventory-withdrawals/types/search'
import { useInventorySearchQuery } from '~/composables/inventory-withdrawals/use-search-query'
import dayjs from 'dayjs'

const recordingStart = dayjs()
  .subtract(1, 'month')
  .startOf('month')
  .format('YYYY-MM-DD')
const recordingEnd = dayjs()
  .subtract(1, 'month')
  .endOf('month')
  .format('YYYY-MM-DD')

const searchConditions = ref<SearchConditions>({
  recordingStart: recordingStart,
  recordingEnd: recordingEnd,
})

const router = useRouter()
const {
  setSearchConditionsFromQuery,
  buildQueryParams,
  searchConditionsToLocationQuery,
} = useInventorySearchQuery()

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
const { fetchInventories } = inventoryStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const reFetchInventories = async () => {
  try {
    fetching.value = true
    const query = searchConditionsToLocationQuery(searchConditions.value)
    await fetchInventories(query)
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
  <UiInventoryWithdrawalsSearch v-model="recordingStart" @submit="onSearch" />
</template>
