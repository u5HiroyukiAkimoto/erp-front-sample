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
  orderId: '',
  orderName: '',
  workName: '',
  customerName: '',
  dueDate: '',
  startDate: '',
  endDate: '',
  categoryName: '',
  isSbRelated: false,
  debitsDate: '',
  amountMin: null,
  amountMax: null,
  invoiceType: '',
  remarks: '',
})

const router = useRouter()

/**
 * URLのクエリパラメータから検索条件を設定する関数
 */
const setSearchConditionsFromQuery = () => {
  const query = router.currentRoute.value.query as Record<string, string>
  for (const key in searchConditions.value) {
    if (
      Object.prototype.hasOwnProperty.call(searchConditions.value, key) &&
      query[key] !== undefined
    ) {
      const value = query[key]
      const searchKey = key as keyof SearchConditions

      if (searchKey === 'tab') {
        if (value === 'all' || value === 'credit' || value === 'debits') {
          searchConditions.value[searchKey] = value
        } else {
          searchConditions.value[searchKey] = 'all' // デフォルト値
        }
        continue
      }

      // 型に応じて値を変換
      if (searchKey === 'isSbRelated') {
        searchConditions.value[searchKey] = value === 'true'
      } else if (searchKey === 'amountMin' || searchKey === 'amountMax') {
        const numValue = Number.parseInt(value, 10)
        searchConditions.value[searchKey] = Number.isNaN(numValue)
          ? null
          : numValue
      } else {
        if (
          searchKey === 'dueDate' ||
          searchKey === 'startDate' ||
          searchKey === 'endDate' ||
          searchKey === 'debitsDate'
        ) {
          searchConditions.value[searchKey] = value ? dayjs(value).toDate() : ''
        } else {
          searchConditions.value[searchKey] = value as string
        }
      }
    }
  }
}

onMounted(() => {
  setSearchConditionsFromQuery()
})

const transactionStore = useTransactionStore()
const { fetchTransactionsFromSearch } = transactionStore
const { buildQueryParams } = useTransactionSearchQuery()
const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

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
      'order-name': searchConditions.value.orderName,
      'work-name': searchConditions.value.workName,
      'customer-name': searchConditions.value.customerName,
      'due-date': dayjs(searchConditions.value.dueDate).format('YYYY-MM-DD'),
      'start-date': dayjs(searchConditions.value.startDate).format(
        'YYYY-MM-DD'
      ),
      'end-date': dayjs(searchConditions.value.endDate).format('YYYY-MM-DD'),
      'category-name': searchConditions.value.categoryName || '',
      'is-sb-related': searchConditions.value.isSbRelated,
      'debits-date': dayjs(searchConditions.value.debitsDate).format(
        'YYYY-MM-DD'
      ),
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
          <v-tab :value="'credit'">入金情報</v-tab>
          <v-tab :value="'debits'">出金情報</v-tab>
        </v-tabs>
      </div>
    </div>

    <UiTransactionsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
