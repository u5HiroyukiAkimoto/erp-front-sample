<script setup lang="ts">
import dayjs from 'dayjs'
import { useTransactionSearchQuery } from '~/composables/transactions/use-search-query'
import type { SearchConditions } from '@/components/containers/transactions/types/search'
import type { TransactionApiRequest } from '@/stores/transactions/types/api'

// FIXME: プロパティ名をAPIのパラメータベースに統一する
const searchConditions = ref<SearchConditions>({
  tab: 'all',
  branchName: '',
  department: '',
  projectName: '',
  siteId: '',
  orderId: null,
  workName: '',
  supplierId: null,
  dueDate: '',
  startDate: '',
  endDate: '',
  categoryName: '',
  isSbRelated: null,
  debitsDate: '',
  amountMin: null,
  amountMax: null,
  invoiceType: '',
  remarks: '',
})

const router = useRouter()
const { setSearchConditionsFromQuery, buildQueryParams } =
  useTransactionSearchQuery()

onMounted(async () => {
  setSearchConditionsFromQuery(
    router.currentRoute.value.query,
    searchConditions
  )
  await fetchOrderList()
})

const transactionStore = useTransactionStore()
const { fetchTransactionsFromSearch } = transactionStore

const orderStore = useOrderStore()
const { fetchOrders } = orderStore
const { orders } = storeToRefs(orderStore)

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

const fetchOrderList = async () => {
  fetching.value = true
  const departmentId = 1 // FIXME:仮の部署ID、必要に応じて変更
  try {
    await fetchOrders(departmentId)
    await fetchSuppliers()
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

type Order = {
  value: number
  title: string
}
const ordersList = computed<Order[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: order.code,
  }))
})

const supplierStore = useSupplierStore()
const { fetchSuppliers } = supplierStore
const { suppliers } = storeToRefs(supplierStore)

const suppliersList = computed(() => {
  return suppliers.value.map((supplier) => ({
    value: supplier.id,
    title: supplier.name,
  }))
})

const reFetchTransactionsList = async () => {
  try {
    fetching.value = true

    const params: TransactionApiRequest = {
      type: searchConditions.value.tab,
      'branch-name': searchConditions.value.branchName,
      department: searchConditions.value.department,
      'project-name': searchConditions.value.projectName,
      'site-id': searchConditions.value.siteId,
      'order-id': searchConditions.value.orderId,
      'work-name': searchConditions.value.workName,
      'supplier-id': searchConditions.value.supplierId,
      'due-date': searchConditions.value.dueDate
        ? dayjs(searchConditions.value.dueDate).format('YYYY-MM-DD')
        : '',
      'start-date': searchConditions.value.startDate
        ? dayjs(searchConditions.value.startDate).format('YYYY-MM-DD')
        : '',
      'end-date': searchConditions.value.endDate
        ? dayjs(searchConditions.value.endDate).format('YYYY-MM-DD')
        : '',
      'category-name': searchConditions.value.categoryName || '',
      'is-sb-related': searchConditions.value.isSbRelated,
      'debits-date': searchConditions.value.debitsDate
        ? dayjs(searchConditions.value.debitsDate).format('YYYY-MM-DD')
        : '',
      'amount-min': searchConditions.value.amountMin || null,
      'amount-max': searchConditions.value.amountMax || null,
      'invoice-type': searchConditions.value.invoiceType || '',
      remarks: searchConditions.value.remarks,
    }

    await fetchTransactionsFromSearch(params)
  } catch (error) {
    handleApiError(error, '入出金データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const queryParams = buildQueryParams(searchConditions.value)
  router.push(`/transactions?${queryParams}`)
  await reFetchTransactionsList()
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <v-tabs
          v-model="searchConditions.tab"
          color="primaryDark"
          background-color="white"
          class="rounded-lg shadow-sm"
        >
          <v-tab :value="'all'">入出金情報</v-tab>
          <v-tab :value="'credits'">入金情報</v-tab>
          <v-tab :value="'debits'">出金情報</v-tab>
        </v-tabs>
      </div>
    </div>

    <UiTransactionsSearch
      v-model="searchConditions"
      :orders="ordersList"
      :suppliers="suppliersList"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
