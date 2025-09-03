<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

const targetMonth = dayjs().subtract(1, 'month').startOf('day').toDate()
const searchConditions = ref<SearchConditions>({
  recordingDate: targetMonth,
  orderCode: '',
  siteId: '',
  isDone: null,
  scheduledInspectionStart: '',
  scheduledInspectionEnd: '',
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
  <UiReportsSearch v-model="searchConditions" @submit="onSearch" />
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
