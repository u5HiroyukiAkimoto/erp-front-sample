import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  TabSpecificData,
  SearchConditions,
  Tabs,
} from '@/components/containers/transactions/types/search'
import type { TransactionApiRequest } from '@/stores/transactions/types/api'

export const useTransactionSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    for (const key in searchConditions.value) {
      if (
        Object.prototype.hasOwnProperty.call(searchConditions.value, key) &&
        query[key] !== undefined
      ) {
        const value = query[key] as string // queryの値はstringかstring[]なのでstringにキャスト
        const searchKey = key as keyof SearchConditions

        if (searchKey === 'tab') {
          if (value === 'all' || value === 'credit' || value === 'debits') {
            searchConditions.value[searchKey] = value as Tabs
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
        } else if (
          searchKey === 'dueDate' ||
          searchKey === 'startDate' ||
          searchKey === 'endDate' ||
          searchKey === 'debitsDate'
        ) {
          searchConditions.value[searchKey] = value ? dayjs(value).toDate() : ''
        } else {
          searchConditions.value[searchKey] = value
        }
      }
    }
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: TransactionApiRequest = {
      type: searchConditions.tab,
      'branch-name': searchConditions.branchName,
      department: searchConditions.department,
      'project-name': searchConditions.projectName,
      'site-id': searchConditions.siteId,
      'order-id': searchConditions.orderId,
      'work-name': searchConditions.workName,
      'category-name': searchConditions.categoryName,
      'due-date': searchConditions.dueDate
        ? dayjs(searchConditions.dueDate).format('YYYY-MM-DD')
        : '',
      'is-sb-related': searchConditions.isSbRelated,
      'amount-min': searchConditions.amountMin,
      'amount-max': searchConditions.amountMax,
      'start-date': searchConditions.startDate
        ? dayjs(searchConditions.startDate).format('YYYY-MM-DD')
        : '',
      'end-date': searchConditions.endDate
        ? dayjs(searchConditions.endDate).format('YYYY-MM-DD')
        : '',
      remarks: searchConditions.remarks,
    }

    let tabSpecificData: TabSpecificData = {}

    if (searchConditions.tab === 'credit') {
      tabSpecificData = {
        customerName: searchConditions.customerName,
      }
    } else if (searchConditions.tab === 'debits') {
      tabSpecificData = {
        orderName: searchConditions.orderName,
        debitsDate: searchConditions.debitsDate,
        invoiceType: searchConditions.invoiceType,
      }
    }

    const searchData = {
      ...baseData,
      ...tabSpecificData,
    }

    const filtered = Object.fromEntries(
      Object.entries(searchData).filter(([, value]) => {
        if (Array.isArray(value)) {
          return value.some(
            (item) =>
              (typeof item === 'string' ? item !== '' : true) &&
              item !== null &&
              item !== undefined
          )
        }
        return value !== '' && value !== null && value !== undefined
      })
    )

    return new URLSearchParams(
      Object.entries(filtered).reduce((acc, [key, value]) => {
        acc[key] = String(value)
        return acc
      }, {} as Record<string, string>)
    ).toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
