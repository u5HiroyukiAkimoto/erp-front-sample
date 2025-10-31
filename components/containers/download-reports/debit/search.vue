<script setup lang="ts">
import dayjs from 'dayjs'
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

const createdAt = computed(() => dayjs().format('YYYY年MM月DD日'))
</script>

<template>
  <UiDownloadReportsSearch
    v-model="searchConditions"
    :department-options="departmentOptions"
    :location-options="locationOptions"
    @submit="onSearch"
  />

  <div class="flex justify-between items-start mt-8 mb-6">
    <div class="text-left">
      <p class="text-lg font-bold">
        2025年 10月一心グループ協力会社 支払先一覧・互助会会費
      </p>
    </div>

    <div class="text-right text-sm leading-tight">
      <p><b>部門：ネットワークシステム部</b></p>
      <p>作成日：{{ createdAt }}</p>
    </div>
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
