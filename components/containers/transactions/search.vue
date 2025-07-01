<script setup lang="ts">
import dayjs from 'dayjs'
import { useTransactionSearchQuery } from '@/composables/transactions/use-search-query'
import type { SearchConditions } from '@/components/containers/transactions/types/search'
import type { TransactionApiRequest } from '@/stores/transactions/types/api'

const searchConditions = ref<SearchConditions>({
  tab: 'all',
  branchCode: '',
  departmentId: null,
  projectName: '',
  siteIds: [],
  orderIds: [],
  orderName: '',
  supplierId: null,
  recordingStart: '',
  recordingEnd: '',
  createdStart: '',
  createdEnd: '',
  categoryName: '',
  isSbRelated: null,
  debitsDate: '',
  amountMin: null,
  amountMax: null,
  paymentMethod: null,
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

  fetching.value = true
  await Promise.all([fetchSiteList(), fetchOrderList(), fetchSuppliersList()])
  fetching.value = false
})

const transactionStore = useTransactionStore()
const { fetchTransactionsFromSearch } = transactionStore

const siteStore = useSiteStore()
const { fetchSites } = siteStore
const { sites } = storeToRefs(siteStore)
const siteOptions = computed(() => {
  return sites.value.map((site) => ({
    title: site.code,
    value: site.id,
  }))
})
const fetchSiteList = async () => {
  try {
    await fetchSites()
  } catch (err) {
    handleApiError(err, 'サイトの取得に失敗しました。')
  }
}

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

const reFetchTransactionsList = async () => {
  try {
    fetching.value = true

    const params: TransactionApiRequest = {
      type: searchConditions.value.tab,
      'branch-code': searchConditions.value.branchCode,
      'department-id': searchConditions.value.departmentId ?? undefined,
      'project-name': searchConditions.value.projectName,
      'site-ids': searchConditions.value.siteIds
        ? searchConditions.value.siteIds.join(',')
        : undefined,
      'order-ids': searchConditions.value.orderIds
        ? searchConditions.value.orderIds.join(',')
        : undefined,
      'order-name': searchConditions.value.orderName,
      'supplier-id': searchConditions.value.supplierId ?? undefined,
      'recording-start': searchConditions.value.recordingStart
        ? dayjs(searchConditions.value.recordingStart).format('YYYY-MM-DD')
        : '',
      'recording-end': searchConditions.value.recordingEnd
        ? dayjs(searchConditions.value.recordingEnd).format('YYYY-MM-DD')
        : '',
      'created-start': searchConditions.value.createdStart
        ? dayjs(searchConditions.value.createdStart).format('YYYY-MM-DD')
        : '',
      'created-end': searchConditions.value.createdEnd
        ? dayjs(searchConditions.value.createdEnd).format('YYYY-MM-DD')
        : '',
      'category-name': searchConditions.value.categoryName || '',
      'is-sb-related':
        searchConditions.value.isSbRelated !== null
          ? searchConditions.value.isSbRelated
          : undefined,
      'expected-debit-date': searchConditions.value.debitsDate
        ? dayjs(searchConditions.value.debitsDate).format('YYYY-MM-DD')
        : '',
      'min-amount': searchConditions.value.amountMin || undefined,
      'max-amount': searchConditions.value.amountMax || undefined,
      'debit-method': searchConditions.value.paymentMethod || undefined,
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
      :sites="siteOptions"
      :orders="ordersOptions"
      :suppliers="suppliersOptions"
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
