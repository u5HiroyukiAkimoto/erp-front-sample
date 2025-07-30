<script setup lang="ts">
import { useReportsSearchQuery } from '@/composables/reports/use-search-query'
import type { SearchConditions } from '@/components/containers/reports/types/search'

const searchConditions = ref<SearchConditions>({
  targetYear: '2025',
  targetMonth: '6',
  code: '',
  siteId: '',
  type: 'all',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams, buildApiParams } =
  useReportsSearchQuery()

onMounted(async () => {
  setSearchConditionsFromQuery(
    router.currentRoute.value.query,
    searchConditions
  )

  fetching.value = true
  await Promise.all([
    fetchOrderList(),
    fetchSuppliersList(),
    fetchDepartmentList(),
  ])
  fetching.value = false
})

const reportsStore = useReportsStore()
// const { fetchTransactionsFromSearch } = transactionStore
const { fetchReportsFromSearch } = reportsStore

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

const orderStore = useOrderStore()
const { fetchOrders } = orderStore
const { orders } = storeToRefs(orderStore)

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const fetchOrderList = async () => {
  try {
    await fetchOrders()
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}

type Order = {
  value: number
  title: string
}
const ordersOptions = computed<Order[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: order.code,
  }))
})

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore
const { suppliers } = storeToRefs(supplierStore)

const suppliersOptions = computed(() => {
  return suppliers.value.map((supplier) => ({
    value: supplier.id,
    title: supplier.name,
  }))
})

const fetchSuppliersList = async () => {
  try {
    await fetchSuppliers()
  } catch (err) {
    handleApiError(err, 'サプライヤーの取得に失敗しました。')
  }
}

const reFetchReportsList = async () => {
  try {
    fetching.value = true

    const params = buildApiParams(searchConditions.value)
    console.log('params', params)
    await fetchReportsFromSearch(params)
  } catch (error) {
    handleApiError(error, '完成未成データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  console.log('searchConditions.value', searchConditions.value)
  // ここでバリデーションチェック？
  const queryParams = buildQueryParams(searchConditions.value)
  console.log('queryParams', queryParams)
  router.push(`/reports?${queryParams}`)
  await reFetchReportsList()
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

    <UiReportsSearch
      v-model="searchConditions"
      :orders="ordersOptions"
      :suppliers="suppliersOptions"
      :department-options="departmentOptions"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
