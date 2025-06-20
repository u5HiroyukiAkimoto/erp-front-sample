import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  TabSpecificData,
  SearchConditions,
  Tabs,
} from '@/components/containers/transactions/types/search'
import type { TransactionApiRequest } from '@/stores/transactions/types/api'

export const useTransactionSearchQuery = () => {
  // APIクエリパラメータキーからSearchConditionsキーへのマッピング
  const apiToSearchMap: { [apiParam: string]: keyof SearchConditions } = {
    type: 'tab',
    'branch-name': 'branchName',
    department: 'department',
    'project-name': 'projectName',
    'site-id': 'siteId',
    'order-id': 'orderId',
    'supplier-id': 'supplierId',
    'work-name': 'workName',
    'due-date': 'dueDate',
    'start-date': 'startDate',
    'end-date': 'endDate',
    'category-name': 'categoryName',
    'is-sb-related': 'isSbRelated',
    'debits-date': 'debitsDate',
    'amount-min': 'amountMin',
    'amount-max': 'amountMax',
    'invoice-type': 'invoiceType',
    remarks: 'remarks',
  }

  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリのキーを反復処理
    for (const queryApiKey in query) {
      if (Object.prototype.hasOwnProperty.call(query, queryApiKey)) {
        // APIキーをSearchConditionsのキーにマッピング
        const searchConditionKey = apiToSearchMap[queryApiKey]

        if (
          searchConditionKey &&
          Object.prototype.hasOwnProperty.call(
            searchConditions.value,
            searchConditionKey
          )
        ) {
          const rawValue = query[queryApiKey]
          // 値がnullまたはundefinedの場合はスキップ
          if (rawValue === null || rawValue === undefined) {
            continue
          }

          // 値が配列の場合は最初の要素を使用し、それ以外の場合はそのまま使用
          const value = Array.isArray(rawValue) ? rawValue[0] : rawValue

          // 後続の解析のために値を文字列に強制変換
          const stringValue = String(value)

          // 型固有の変換
          if (searchConditionKey === 'tab') {
            if (
              stringValue === 'all' ||
              stringValue === 'credits' ||
              stringValue === 'debits'
            ) {
              searchConditions.value[searchConditionKey] = stringValue as Tabs
            } else {
              searchConditions.value[searchConditionKey] = 'all' // デフォルト値
            }
          } else if (searchConditionKey === 'isSbRelated') {
            searchConditions.value[searchConditionKey] = stringValue === 'true'
          } else if (
            searchConditionKey === 'amountMin' ||
            searchConditionKey === 'amountMax'
          ) {
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (
            searchConditionKey === 'dueDate' ||
            searchConditionKey === 'startDate' ||
            searchConditionKey === 'endDate' ||
            searchConditionKey === 'debitsDate'
          ) {
            if (stringValue) {
              const date = dayjs(stringValue) // YYYY-MM-DD形式を想定
              searchConditions.value[searchConditionKey] = date.isValid()
                ? date.toDate()
                : ''
            } else {
              searchConditions.value[searchConditionKey] = ''
            }
          } else if (searchConditionKey === 'orderId') {
            // orderIdはnullまたは数値を期待
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (searchConditionKey === 'supplierId') {
            // supplierIdもnullまたは数値を期待
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else {
            // 文字列プロパティのデフォルトケース
            searchConditions.value[searchConditionKey] = stringValue
          }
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
      'supplier-id': searchConditions.supplierId,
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

    if (searchConditions.tab === 'debits') {
      tabSpecificData = {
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
