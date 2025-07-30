import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type {
  SearchConditions,
  Tabs,
} from '@/components/containers/reports/types/search'
import type { ReportsApiRequest } from '@/stores/reports/api'

export const useReportsSearchQuery = () => {
  console.log('log useReportsSearchQuery')
  // APIクエリパラメータキーからSearchConditionsキーへのマッピング
  const apiToSearchMap: { [apiParam: string]: keyof SearchConditions } = {
    'target-year': 'targetYear',
    'target-month': 'targetMonth',
    code: 'code',
    'site-id': 'siteId',
    type: 'type',
  }
  console.log('apiToSearchMap: ', apiToSearchMap)

  // ヘルパー関数：URLクエリ値の正規化
  const normalizeQueryValue = (
    rawValue: string | string[] | null | undefined,
    isArrayType = false
  ): string | string[] => {
    console.log('rawValue', rawValue)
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
  console.log('normalizeQueryValue: ', normalizeQueryValue)

  // ヘルパー関数：タブ値の変換
  const convertToTab = (value: string | string[]): Tabs => {
    const stringValue = Array.isArray(value) ? value[0] || '' : String(value)
    const validTabs: Tabs[] = ['all', 'finished', 'unfinished']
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
  // const formatDateValue = (
  //   value: string | Date | undefined
  // ): string | undefined => {
  //   return value ? dayjs(value).format('YYYY-MM-DD') : undefined
  // }

  // // ヘルパー関数：配列の結合
  // const joinArrayValue = (value: number[] | null): string | undefined => {
  //   return value?.length ? value.join(',') : undefined
  // }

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
    console.log('searchConditions', searchConditions)
    const baseData: ReportsApiRequest = {
      // 'target-year': formatDateValue(searchConditions.targetYear),
      // 'target-month': formatDateValue(searchConditions.targetMonth),
      'target-year': searchConditions.targetYear,
      'target-month': searchConditions.targetMonth,
      code: searchConditions.code,
      'site-id': searchConditions.siteId,
      type: searchConditions.type,
    }

    // 有効な値のみをフィルタリング
    const validEntries = Object.entries(baseData).filter(([, value]) =>
      isValidValue(value)
    )
    console.log('validEntries', validEntries)

    // クエリパラメータ文字列を構築
    return validEntries
      .map(([key, value]) => encodeQueryParam(key, value))
      .join('&')
  }

  const buildApiParams = (
    searchConditions: SearchConditions
  ): ReportsApiRequest => {
    console.log('searchConditions', searchConditions)
    return {
      'target-year': searchConditions.targetYear,
      'target-month': searchConditions.targetMonth,
      code: searchConditions.code,
      'site-id': searchConditions.siteId,
      type: searchConditions.type,
    }
  }

  return {
    buildQueryParams,
    buildApiParams,
    setSearchConditionsFromQuery,
  }
}
