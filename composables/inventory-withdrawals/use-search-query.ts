import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type { SearchConditions } from '~/components/containers/inventory-withdrawals/types/search'
import type { GetInventoriesParams } from '~/stores/inventory-withdrawals/types/api'

export const useInventorySearchQuery = () => {
  // SearchConditionsをLocationQueryに変換する関数
  const searchConditionsToLocationQuery = (
    searchConditions: SearchConditions
  ): LocationQuery => {
    const query: LocationQuery = {}

    if (searchConditions.recordingStart) {
      query['recording-start'] = dayjs(searchConditions.recordingStart).format(
        'YYYY-MM-DD'
      )
    }
    if (searchConditions.recordingEnd) {
      query['recording-end'] = dayjs(searchConditions.recordingEnd).format(
        'YYYY-MM-DD'
      )
    }

    return query
  }
  // APIクエリパラメータキーからSearchConditionsキーへのマッピング
  const apiToSearchMap: { [apiParam: string]: keyof SearchConditions } = {
    'recording-start': 'recordingStart',
    'recording-end': 'recordingEnd',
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
    recordingStart: convertToDate,
    recordingEnd: convertToDate,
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
    if (!value) return undefined
    return dayjs(value).format('YYYY-MM-DD')
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: GetInventoriesParams = {
      'recording-start': formatDateValue(
        searchConditions.recordingStart
      ) as string,
      'recording-end': formatDateValue(searchConditions.recordingEnd) as string,
    }

    const filtered = Object.fromEntries(
      Object.entries(baseData).filter(([, value]) => {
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
    searchConditionsToLocationQuery,
  }
}
