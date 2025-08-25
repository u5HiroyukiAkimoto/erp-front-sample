<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

const targetMonth = dayjs().subtract(1, 'month').startOf('day').toDate()
const searchConditions = ref<SearchConditions>({
  recordingDate: targetMonth,
  orderCode: '',
  siteId: '',
  isDone: null,
})

const { setSearchConditionsFromQuery, buildQueryParams } =
  useReportsSearchQuery()

const reportStore = useReportStore()
const { fetchReportsFromSearch } = reportStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

onMounted(async () => {
  setSearchConditionsFromQuery(
    router.currentRoute.value.query,
    searchConditions
  )
})

const router = useRouter()

const reFetchReports = async () => {
  try {
    fetching.value = true
    await fetchReportsFromSearch(searchConditions.value)
  } catch (error) {
    handleApiError(error, 'オーダーの再取得に失敗しました。')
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
  await reFetchReports()
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <p class="text-sm font-bold">オーダーID検索</p>
      </div>
    </div>

    <UiReportsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
