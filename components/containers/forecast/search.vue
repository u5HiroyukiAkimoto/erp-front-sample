<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/forecast/types/search'

const { handleApiError } = useApiErrorHandling()
const { buildQueryParams, setSearchConditionsFromQuery } =
  useForecastSearchQuery()

const route = useRoute()
const fetching = defineModel<boolean>({ default: false })

const forecastStore = useForecastStore()
const materialStore = useMaterialStore()
const {
  fetchForecastsCost,
  fetchForecastsOutsourcing,
  fetchForecastsAdjustment,
} = forecastStore
const { fetchMaterials } = materialStore

const searchConditions = ref<SearchConditions>({
  recordingDate: '',
  departmentId: null,
})

onMounted(async () => {
  setSearchConditionsFromQuery(route.query, searchConditions)
  fetching.value = true
  await fetchDepartmentList()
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

    await Promise.all([
      fetchForecastsCost(query),
      fetchMaterials(query),
      fetchForecastsAdjustment(query),
      fetchForecastsOutsourcing(query),
    ])
  } catch (err) {
    handleApiError(err, '原価予測の検索に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <UiForecastSearch
    v-model="searchConditions"
    :department-options
    @submit="onSearch"
  />
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
