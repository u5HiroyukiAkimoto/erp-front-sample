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

  // ヘルパー関数：URLクエリ値の正規化
  const normalizeQueryValue = (
    rawValue: string | string[] | null | undefined,
    isArrayType = false
  ): string | string[] => {
    if (rawValue === null || rawValue === undefined) {
      return isArrayType ? [] : ''
    }

    if (isArrayType) {
      if (Array.isArray(rawValue)) {
        return rawValue
          .filter((v): v is string => v !== null && v !== undefined)
          .map((v) => decodeURIComponent(String(v)))
      } else {
        const decodedValue = decodeURIComponent(String(rawValue))
        return decodedValue.includes(',')
          ? decodedValue
              .split(',')
              .map((v) => v.trim())
              .filter((v) => v !== '')
          : [decodedValue]
      }
    }

    return Array.isArray(rawValue)
      ? decodeURIComponent(String(rawValue[0] || ''))
      : decodeURIComponent(String(rawValue || ''))
  }

  // ヘルパー関数：タブ値の変換
  const convertToTab = (value: string | string[]): Tabs => {
    const stringValue = Array.isArray(value) ? value[0] || '' : String(value)
    const validTabs: Tabs[] = ['all', 'credits', 'debits']
    return validTabs.includes(stringValue as Tabs)
      ? (stringValue as Tabs)
      : 'all'
  }

  // ヘルパー関数：数値配列への変換
  const convertToNumberArray = (value: string | string[]): number[] | null => {
    const arrayValue = Array.isArray(value) ? value : [String(value)]
    const numbers = arrayValue
      .map((v) => Number.parseInt(String(v), 10))
      .filter((num) => !Number.isNaN(num))
    return numbers.length > 0 ? numbers : null
  }

  // ヘルパー関数：単一数値への変換
  const convertToNumber = (value: string | string[]): number | null => {
    const stringValue = Array.isArray(value) ? value[0] || '' : String(value)
    const numValue = Number.parseInt(stringValue, 10)
    return Number.isNaN(numValue) ? null : numValue
  }

  // ヘルパー関数：ブール値への変換
  const convertToBoolean = (value: string | string[]): boolean => {
    const stringValue = Array.isArray(value) ? value[0] || '' : String(value)
    return stringValue === 'true'
  }

  // ヘルパー関数：日付への変換
  const convertToDate = (value: string | string[]): Date | string => {
    const stringValue = Array.isArray(value) ? value[0] || '' : String(value)
    if (!stringValue) return ''

    const date = dayjs(stringValue)
    return date.isValid() ? date.toDate() : ''
  }

  // ヘルパー関数：文字列値の取得
  const convertToString = (value: string | string[]): string => {
    return Array.isArray(value) ? value[0] || '' : String(value)
  }

  // 型変換マップ
  const typeConverters = {
    tab: convertToTab,
    orderIds: convertToNumberArray,
    siteIds: convertToNumberArray,
    isSbRelated: convertToBoolean,
    amountMin: convertToNumber,
    amountMax: convertToNumber,
    supplierId: convertToNumber,
    departmentId: convertToNumber,
    recordingStart: convertToDate,
    recordingEnd: convertToDate,
    createdStart: convertToDate,
    createdEnd: convertToDate,
    debitsDate: convertToDate,
    paymentMethod: convertToString,
    default: convertToString,
  } as const

  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // クエリパラメータを処理
    Object.entries(query)
      .filter(([queryApiKey]) => queryApiKey in apiToSearchMap)
      .forEach(([queryApiKey, rawValue]) => {
        const searchConditionKey = apiToSearchMap[queryApiKey]

        if (!(searchConditionKey in searchConditions.value)) return

        // 配列型のパラメータかどうかを判定
        const isArrayType =
          queryApiKey === 'order-ids' || queryApiKey === 'site-ids'
        const normalizedValue = normalizeQueryValue(
          rawValue as string | string[] | null | undefined,
          isArrayType
        )

        // 型に応じた変換を実行
        const converter =
          typeConverters[searchConditionKey as keyof typeof typeConverters] ||
          typeConverters.default
        const convertedValue = converter(normalizedValue)

        // 型安全性を保つために明示的にキャストして代入
        ;(searchConditions.value as Record<string, unknown>)[
          searchConditionKey
        ] = convertedValue
      })
  }

  // ヘルパー関数：日付値のフォーマット
  const formatDateValue = (
    value: string | Date | undefined
  ): string | undefined => {
    return value ? dayjs(value).format('YYYY-MM-DD') : undefined
  }

  // ヘルパー関数：配列の結合
  const joinArrayValue = (value: number[] | null): string | undefined => {
    return value?.length ? value.join(',') : undefined
  }

  // ヘルパー関数：値のフィルタリング
  const isValidValue = (value: unknown): boolean => {
    if (Array.isArray(value)) {
      return value.some(
        (item) =>
          (typeof item === 'string' ? item !== '' : true) &&
          item !== null &&
          item !== undefined
      )
    }
    return value !== '' && value !== null && value !== undefined
  }

  // ヘルパー関数：クエリパラメータのエンコード
  const encodeQueryParam = (key: string, value: unknown): string => {
    const stringValue = String(value)
    // カンマを含む値（order-ids, site-idsなど）はエンコードしない
    if (key === 'order-ids' || key === 'site-ids') {
      return `${encodeURIComponent(key)}=${stringValue}`
    }
    return `${encodeURIComponent(key)}=${encodeURIComponent(stringValue)}`
  }

  const buildQueryParams = (searchConditions: SearchConditions): string => {
    const baseData: TransactionApiRequest = {
      type: searchConditions.tab,
      'recording-start': formatDateValue(searchConditions.recordingStart),
      'recording-end': formatDateValue(searchConditions.recordingEnd),
      'department-id': searchConditions.departmentId || undefined,
      'project-name': searchConditions.projectName || undefined,
      'site-ids': joinArrayValue(searchConditions.siteIds),
      'order-ids': joinArrayValue(searchConditions.orderIds),
      'supplier-id': searchConditions.supplierId || undefined,
      'order-name': searchConditions.orderName || undefined,
      'category-name': searchConditions.categoryName || undefined,
      'is-sb-related': searchConditions.isSbRelated || undefined,
      'min-amount': searchConditions.amountMin || undefined,
      'max-amount': searchConditions.amountMax || undefined,
      'branch-code': searchConditions.branchCode || undefined,
      'created-start': formatDateValue(searchConditions.createdStart),
      'created-end': formatDateValue(searchConditions.createdEnd),
      'expected-debit-date': formatDateValue(searchConditions.debitsDate),
      'debit-method': searchConditions.paymentMethod || undefined,
      remarks: searchConditions.remarks || undefined,
    }

    // 有効な値のみをフィルタリング
    const validEntries = Object.entries(baseData).filter(([, value]) =>
      isValidValue(value)
    )

    // クエリパラメータ文字列を構築
    return validEntries
      .map(([key, value]) => encodeQueryParam(key, value))
      .join('&')
  }

  const buildApiParams = (
    searchConditions: SearchConditions
  ): TransactionApiRequest => {
    return {
      type: searchConditions.tab,
      'branch-code': searchConditions.branchCode || undefined,
      'department-id': searchConditions.departmentId ?? undefined,
      'project-name': searchConditions.projectName || undefined,
      'site-ids': joinArrayValue(searchConditions.siteIds),
      'order-ids': joinArrayValue(searchConditions.orderIds),
      'order-name': searchConditions.orderName || undefined,
      'supplier-id': searchConditions.supplierId ?? undefined,
      'recording-start': formatDateValue(searchConditions.recordingStart),
      'recording-end': formatDateValue(searchConditions.recordingEnd),
      'created-start': formatDateValue(searchConditions.createdStart),
      'created-end': formatDateValue(searchConditions.createdEnd),
      'category-name': searchConditions.categoryName || undefined,
      'is-sb-related': searchConditions.isSbRelated ?? undefined,
      'expected-debit-date': formatDateValue(searchConditions.debitsDate),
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
