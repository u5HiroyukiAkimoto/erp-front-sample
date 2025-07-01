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
    'site-ids': 'siteIds',
    'order-ids': 'orderIds',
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
          if (queryApiKey === 'order-ids' || queryApiKey === 'site-ids') {
            if (Array.isArray(rawValue)) {
              value = rawValue
                .filter((v) => v !== null)
                .map((v) => decodeURIComponent(String(v)))
            } else if (rawValue !== null) {
              // URLデコードしてから、カンマで分割して配列にする
              const decodedValue = decodeURIComponent(String(rawValue))
              value = decodedValue.includes(',')
                ? decodedValue
                    .split(',')
                    .map((v) => v.trim())
                    .filter((v) => v !== '')
                : [decodedValue]
            } else {
              value = []
            }
          } else {
            const decodedValue = Array.isArray(rawValue)
              ? decodeURIComponent(String(rawValue[0] || ''))
              : decodeURIComponent(String(rawValue || ''))
            value = decodedValue
          }

          // 型固有の変換
          if (searchConditionKey === 'tab') {
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
            if (
              stringValue === 'all' ||
              stringValue === 'credits' ||
              stringValue === 'debits'
            ) {
              searchConditions.value[searchConditionKey] = stringValue as Tabs
            } else {
              searchConditions.value[searchConditionKey] = 'all' // デフォルト値
            }
          } else if (
            searchConditionKey === 'orderIds' ||
            searchConditionKey === 'siteIds'
          ) {
            // 配列の場合は数値配列に変換
            if (Array.isArray(value)) {
              const numArray = value
                .map((v) => Number.parseInt(String(v), 10))
                .filter((num) => !Number.isNaN(num))
              searchConditions.value[searchConditionKey] =
                numArray.length > 0 ? numArray : null
            } else {
              const numValue = Number.parseInt(String(value), 10)
              searchConditions.value[searchConditionKey] = Number.isNaN(
                numValue
              )
                ? null
                : [numValue]
            }
          } else if (searchConditionKey === 'isSbRelated') {
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
            searchConditions.value[searchConditionKey] = stringValue === 'true'
          } else if (
            searchConditionKey === 'amountMin' ||
            searchConditionKey === 'amountMax'
          ) {
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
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
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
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
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (searchConditionKey === 'departmentId') {
            // departmentIdもnullまたは数値を期待
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
            const numValue = Number.parseInt(stringValue, 10)
            searchConditions.value[searchConditionKey] = Number.isNaN(numValue)
              ? null
              : numValue
          } else if (searchConditionKey === 'paymentMethod') {
            // paymentMethodは特定の値のみ許可
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
            searchConditions.value[searchConditionKey] = stringValue as
              | 'CASH'
              | 'ELECTRONIC_BILL'
              | 'BILL'
              | 'CASH_AND_BILL'
              | 'CASH_AND_ELECTRONIC_BILL'
              | null
          } else {
            // 文字列プロパティのデフォルトケース
            const stringValue = Array.isArray(value)
              ? value[0] || ''
              : String(value)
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
      'site-ids': searchConditions.siteIds
        ? searchConditions.siteIds.join(',')
        : undefined,
      'order-ids': searchConditions.orderIds
        ? searchConditions.orderIds.join(',')
        : undefined,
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

    // URLSearchParamsを使わずに手動でクエリ文字列を構築
    // カンマがエンコードされないようにする
    const queryParts: string[] = []
    Object.entries(filtered).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // カンマを含む値（order-ids, site-idsなど）はエンコードしない
        if (key === 'order-ids' || key === 'site-ids') {
          queryParts.push(`${encodeURIComponent(key)}=${value}`)
        } else {
          queryParts.push(
            `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`
          )
        }
      }
    })

    return queryParts.join('&')
  }

  const buildApiParams = (
    searchConditions: SearchConditions
  ): TransactionApiRequest => {
    return {
      type: searchConditions.tab,
      'branch-code': searchConditions.branchCode || undefined,
      'department-id': searchConditions.departmentId ?? undefined,
      'project-name': searchConditions.projectName || undefined,
      'site-ids': searchConditions.siteIds?.length
        ? searchConditions.siteIds.join(',')
        : undefined,
      'order-ids': searchConditions.orderIds?.length
        ? searchConditions.orderIds.join(',')
        : undefined,
      'order-name': searchConditions.orderName || undefined,
      'supplier-id': searchConditions.supplierId ?? undefined,
      'recording-start': searchConditions.recordingStart
        ? dayjs(searchConditions.recordingStart).format('YYYY-MM-DD')
        : undefined,
      'recording-end': searchConditions.recordingEnd
        ? dayjs(searchConditions.recordingEnd).format('YYYY-MM-DD')
        : undefined,
      'created-start': searchConditions.createdStart
        ? dayjs(searchConditions.createdStart).format('YYYY-MM-DD')
        : undefined,
      'created-end': searchConditions.createdEnd
        ? dayjs(searchConditions.createdEnd).format('YYYY-MM-DD')
        : undefined,
      'category-name': searchConditions.categoryName || undefined,
      'is-sb-related': searchConditions.isSbRelated ?? undefined,
      'expected-debit-date': searchConditions.debitsDate
        ? dayjs(searchConditions.debitsDate).format('YYYY-MM-DD')
        : undefined,
      'min-amount': searchConditions.amountMin ?? undefined,
      'max-amount': searchConditions.amountMax ?? undefined,
      'debit-method': searchConditions.paymentMethod ?? undefined,
      remarks: searchConditions.remarks || undefined,
    }
  }

  return {
    buildQueryParams,
    buildApiParams,
    setSearchConditionsFromQuery,
  }
}
