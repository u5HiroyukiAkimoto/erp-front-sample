<script setup lang="ts">
import type { SearchOrders } from '@/components/containers/orders/types/search'
import { useOrderSearchQuery } from '@/composables/orders/use-search-query'

const searchOrders = ref<SearchOrders>({
  code: '',
  name: '',
  siteCode: '',
  projectName: '',
  departmentId: null,
  managerName: '',
  constructionStatus: '',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams } = useOrderSearchQuery()

const orderStore = useOrderStore()
const { fetchOrdersFromSearch } = orderStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

onMounted(async () => {
  setSearchConditionsFromQuery(router.currentRoute.value.query, searchOrders)
  await fetchDepartmentList()
})

const reFetchOrders = async () => {
  try {
    fetching.value = true
    await fetchOrdersFromSearch(searchOrders.value)
  } catch (error) {
    handleApiError(error, 'オーダーの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const queryParams = buildQueryParams(searchOrders.value)
  const newUrl = queryParams
    ? `${router.currentRoute.value.path}?${queryParams}`
    : router.currentRoute.value.path
  router.push(newUrl)
  await reFetchOrders()
}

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
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">オーダーID検索</p>
      </div>
    </div>

    <UiOrdersSearch
      v-model="searchOrders"
      :department-options
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
