import type { LocationQuery } from 'vue-router'
import dayjs from 'dayjs'
import type {
  SearchConditions,
  Status,
} from '@/components/containers/reports/types/search'
import type { GetReportsParams } from '@/stores/reports/types/api'

export const useReportsSearchQuery = () => {
  // APIクエリパラメータキーからSearchReportsキーへのマッピング
  const apiToSearchMap: Record<keyof GetReportsParams, keyof SearchConditions> =
    {
      'recording-date': 'targetMonth',
      'order-code': 'code',
      'site-id': 'siteId',
      'is-done': 'status',
    }

  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリのキーを反復処理
    for (const queryApiKey in query) {
      if (Object.prototype.hasOwnProperty.call(query, queryApiKey)) {
        // APIキーをSearchOrdersのキーにマッピング
        const searchConditionKey =
          apiToSearchMap[queryApiKey as keyof GetReportsParams]

        if (
          searchConditionKey &&
          Object.prototype.hasOwnProperty.call(
            searchConditions.value,
            searchConditionKey
          )
        ) {
          const rawValue = query[queryApiKey]
          if (rawValue === null || rawValue === undefined) {
            continue
          }

          if (searchConditionKey === 'status') {
            searchConditions.value[searchConditionKey] = rawValue as Status
          } else if (searchConditionKey === 'targetMonth') {
            const adjustMonth = Array.isArray(rawValue) ? rawValue[0] : rawValue
            searchConditions.value[searchConditionKey] =
              dayjs(adjustMonth).toDate()
          } else {
            searchConditions.value[searchConditionKey] = String(rawValue)
          }
        }
      }
    }
  }

  // ヘルパー関数：日付値のフォーマット
  const formatDateValue = (
    value: string | Date | undefined
  ): string | undefined => {
    const adjustValue = Array.isArray(value) ? value[0] : value
    const parsed = dayjs(adjustValue, 'YYYY-MM-DD', true)
    if (!value || !parsed.isValid()) {
      return dayjs().subtract(1, 'month').startOf('day').format('YYYY-MM')
    } else {
      return dayjs(adjustValue).format('YYYY-MM')
    }
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: GetReportsParams = {
      'recording-date':
        formatDateValue(searchConditions.targetMonth) || undefined,
      'order-code': searchConditions.code,
      'site-id': searchConditions.siteId,
      'is-done': searchConditions.status,
    }

    const filtered = Object.fromEntries(
      Object.entries(baseData).filter(([key, value]) => {
        if (key === 'order-code' || key === 'site-id') {
          if (!Number.isNaN(value)) {
            return value
          } else {
            if (key === 'order-code') {
              delete baseData['order-code']
            } else {
              delete baseData['site-id']
            }
          }
        } else {
          return value !== '' && value !== null && value !== undefined
        }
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
