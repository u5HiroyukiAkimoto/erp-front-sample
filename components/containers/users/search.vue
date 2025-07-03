<script setup lang="ts">
import { DEPARTMENT_OPTIONS } from '@/constants/orders'
import type { SearchUsers } from '@/components/containers/users/types/search'
import { useOrderSearchQuery } from '@/composables/orders/use-search-query'

const SearchUsers = ref<SearchUsers>({
  code: '',
  name: '',
  siteCode: '',
  projectName: '',
  departmentId: '',
  managerName: '',
  constructionStatus: '',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams } = useOrderSearchQuery()

const orderStore = useOrderStore()
const { fetchOrdersFromSearch } = orderStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

onMounted(() => {
  setSearchConditionsFromQuery(router.currentRoute.value.query, SearchUsers)
})

const reFetchOrders = async () => {
  try {
    fetching.value = true
    await fetchOrdersFromSearch(SearchUsers.value)
  } catch (error) {
    handleApiError(error, 'オーダーの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const queryParams = buildQueryParams(SearchUsers.value)
  const newUrl = queryParams
    ? `${router.currentRoute.value.path}?${queryParams}`
    : router.currentRoute.value.path
  router.push(newUrl)
  await reFetchOrders()
}

const departmentOptions = computed(() => {
  return DEPARTMENT_OPTIONS.map((option) => ({
    label: option.label,
    value: option.value,
  }))
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">ユーザー検索</p>
      </div>
    </div>

    <UiUsersSearch
      v-model="SearchUsers"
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
