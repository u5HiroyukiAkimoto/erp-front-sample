<script setup lang="ts">
import { DEPARTMENT_OPTIONS } from '@/constants/orders'
import type { SearchOrders } from '@/components/containers/orders/types/search'
import { useOrderSearchQuery } from '@/composables/orders/use-search-query'

const searchOrders = ref<SearchOrders>({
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

// マウント時にURLクエリパラメータから検索条件を復元
onMounted(() => {
  setSearchConditionsFromQuery(router.currentRoute.value.query, searchOrders)
})

// 検索実行関数
const onSearch = () => {
  const queryParams = buildQueryParams(searchOrders.value)

  // URLクエリパラメータを更新してページナビゲーション
  if (queryParams) {
    router.push(`/orders?${queryParams}`)
  } else {
    router.push('/orders')
  }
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
