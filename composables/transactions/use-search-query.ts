import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  SearchConditions,
  Tabs,
} from '@/components/containers/transactions/types/search'
import type { TransactionApiRequest } from '@/stores/transactions/types/api'

export const useTransactionSearchQuery = () => {
  // APIクエリパラメータキーからSearchConditionsキーへのマッピング
  const apiToSearchMap: { [apiParam: string]: keyof SearchConditions } = {
    type: 'tab',
    'recording-start': 'recordingStart',
    'recording-end': 'recordingEnd',
    'department-id': 'departmentId',
    'project-name': 'projectName',
    'site-code': 'siteCode',
    'order-ids': 'orderId',
    'supplier-id': 'supplierId',
    'order-name': 'orderName',
    'category-name': 'categoryName',
    'is-sb-related': 'isSbRelated',
    'min-amount': 'amountMin',
    'max-amount': 'amountMax',
    'branch-code': 'branchCode',
    'created-start': 'createdStart',
    'created-end': 'createdEnd',
    'expected-debit-date': 'debitsDate',
    'debit-method': 'paymentMethod',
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
          // ただし、order-idsの場合は配列をそのまま使用
          let value: string | string[]
          if (queryApiKey === 'order-ids') {
            value = Array.isArray(rawValue)
              ? rawValue.filter((v) => v !== null).map((v) => String(v))
              : rawValue !== null
              ? [String(rawValue)]
              : []
          } else {
            value = Array.isArray(rawValue)
              ? String(rawValue[0] || '')
              : String(rawValue || '')
          }

          // order-idsの場合は配列として処理
          if (searchConditionKey === 'orderId') {
            if (Array.isArray(value)) {
              // 配列の場合、各要素を数値に変換
              const orderIds = value
                .flatMap((val) => (val.includes(',') ? val.split(',') : [val]))
                .map((id) => id.trim())
                .map((id) => Number.parseInt(id, 10))
                .filter((id) => !Number.isNaN(id))
              searchConditions.value[searchConditionKey] =
                orderIds.length > 0 ? orderIds : null
            } else {
              // 単一値の場合
              const stringValue = String(value)
              if (stringValue.includes(',')) {
                const orderIds = stringValue
                  .split(',')
                  .map((id) => id.trim())
                  .map((id) => Number.parseInt(id, 10))
                  .filter((id) => !Number.isNaN(id))
                searchConditions.value[searchConditionKey] =
                  orderIds.length > 0 ? orderIds : null
              } else {
                const numValue = Number.parseInt(stringValue, 10)
                searchConditions.value[searchConditionKey] = Number.isNaN(
                  numValue
                )
                  ? null
                  : [numValue]
              }
            }
            continue
          }

          // 後続の解析のために値を文字列に強制変換
          const stringValue = Array.isArray(value)
            ? value[0] || ''
            : String(value)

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
            searchConditionKey === 'recordingStart' ||
            searchConditionKey === 'recordingEnd' ||
            searchConditionKey === 'createdStart' ||
            searchConditionKey === 'createdEnd' ||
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
          } else if (searchConditionKey === 'supplierId') {
            // supplierIdもnullまたは数値を期待
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (searchConditionKey === 'departmentId') {
            // departmentIdもnullまたは数値を期待
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (searchConditionKey === 'paymentMethod') {
            // paymentMethodは特定の値のみ許可
            searchConditions.value[searchConditionKey] = stringValue as
              | 'CASH'
              | 'ELECTRONIC_BILL'
              | 'BILL'
              | 'CASH_AND_BILL'
              | 'CASH_AND_ELECTRONIC_BILL'
              | null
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
      'recording-start': searchConditions.recordingStart
        ? dayjs(searchConditions.recordingStart).format('YYYY-MM-DD')
        : undefined,
      'recording-end': searchConditions.recordingEnd
        ? dayjs(searchConditions.recordingEnd).format('YYYY-MM-DD')
        : undefined,
      'department-id': searchConditions.departmentId || undefined,
      'project-name': searchConditions.projectName || undefined,
      'site-code': searchConditions.siteCode || undefined,
      'order-ids': searchConditions.orderId || undefined,
      'supplier-id': searchConditions.supplierId || undefined,
      'order-name': searchConditions.orderName || undefined,
      'category-name': searchConditions.categoryName || undefined,
      'is-sb-related': searchConditions.isSbRelated || undefined,
      'min-amount': searchConditions.amountMin || undefined,
      'max-amount': searchConditions.amountMax || undefined,
      'branch-code': searchConditions.branchCode || undefined,
      'created-start': searchConditions.createdStart
        ? dayjs(searchConditions.createdStart).format('YYYY-MM-DD')
        : undefined,
      'created-end': searchConditions.createdEnd
        ? dayjs(searchConditions.createdEnd).format('YYYY-MM-DD')
        : undefined,
      'expected-debit-date': searchConditions.debitsDate
        ? dayjs(searchConditions.debitsDate).format('YYYY-MM-DD')
        : undefined,
      'debit-method': searchConditions.paymentMethod || undefined,
      remarks: searchConditions.remarks || undefined,
    }

    const filtered = Object.fromEntries(
      Object.entries(baseData).filter(([, value]) => {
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
        if (Array.isArray(value)) {
          acc[key] = value.join(',')
        } else {
          acc[key] = String(value)
        }
        return acc
      }, {} as Record<string, string>)
    ).toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
