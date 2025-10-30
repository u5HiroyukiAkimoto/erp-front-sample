<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/download-reports/types/search'

const { handleApiError } = useApiErrorHandling()
const { buildQueryParams, setSearchConditionsFromQuery } =
  useForecastSearchQuery() // ここが変更予定

const route = useRoute()
const fetching = defineModel<boolean>({ default: false })

const forecastStore = useForecastStore() // ここが変更予定
const { fetchForecastsCost } = forecastStore // ここが変更予定

const searchConditions = ref<SearchConditions>({
  recordingDate: '',
  departmentId: null,
  locationId: null,
  reportType: undefined,
})

onMounted(async () => {
  setSearchConditionsFromQuery(route.query, searchConditions)
  fetching.value = true
  await Promise.all([fetchDepartmentList(), fetchLocationList()])
  fetching.value = false
})

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)

const fetchDepartmentList = async () => {
  try {
    await fetchDepartments()
  } catch (error) {
    handleApiError(error, '部門データの取得に失敗しました。')
  }
}

const departmentOptions = computed(() => {
  return departments.value.map((dept) => ({
    value: dept.id,
    title: dept.name,
  }))
})

const locationStore = useLocationStore()
const { fetchLocations } = locationStore
const { locations } = storeToRefs(locationStore)

const fetchLocationList = async () => {
  try {
    await fetchLocations()
  } catch (error) {
    handleApiError(error, '拠点データの取得に失敗しました。')
  }
}

const locationOptions = computed(() => {
  return locations.value.map((lc) => ({
    value: lc.id,
    title: lc.name,
  }))
})

const onSearch = async () => {
  fetching.value = true

  try {
    const router = useRouter()
    const queryString = buildQueryParams(searchConditions.value)

    const query = queryString
      ? Object.fromEntries(new URLSearchParams(queryString))
      : {}

    router.push({
      query,
    })

    await fetchForecastsCost(query) // ここが変更予定
  } catch (err) {
    handleApiError(err, '報告書内容の検索に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <UiDownloadReportsSearch
    v-model="searchConditions"
    :department-options
    :location-options
    @submit="onSearch"
  />
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
