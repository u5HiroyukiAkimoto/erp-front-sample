<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/forecast/types/search'

const { handleApiError } = useApiErrorHandling()
const { buildQueryParams, setSearchConditionsFromQuery } =
  useForecastSearchQuery()

const route = useRoute()
// const router = useRouter()
const fetching = defineModel<boolean>({ default: false })

const forecastStore = useForecastStore()
const {
  fetchForecastsCost,
  fetchForecastsMaterial,
  fetchForecastsOutsourcing,
} = forecastStore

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
      fetchForecastsMaterial(query),
      fetchForecastsOutsourcing(query),
    ])
  } catch (err) {
    handleApiError(err, '原価予測の検索に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const canSearch = computed(() => {
  return !!(
    searchConditions.value.recordingDate && searchConditions.value.departmentId
  )
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <UiForecastSearch
      v-model="searchConditions"
      :department-options
      :disabled="!canSearch"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
