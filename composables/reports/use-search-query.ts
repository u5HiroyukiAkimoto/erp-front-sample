import type { LocationQuery } from 'vue-router'
import dayjs from 'dayjs'
import type { SearchConditions } from '@/components/containers/reports/types/search'
import type { GetReportsParams } from '@/stores/reports/types/api'

export const useReportsSearchQuery = () => {
  // APIクエリパラメータキーからSearchReportsキーへのマッピング
  const apiToSearchMap: Record<keyof GetReportsParams, keyof SearchConditions> =
    {
      'recording-date': 'recordingDate',
      'order-code': 'orderCode',
      'site-id': 'siteId',
      'is-done': 'isDone',
      'scheduled-inspection-start': 'scheduledInspectionStart',
      'scheduled-inspection-end': 'scheduledInspectionEnd',
    }

  // クエリの抽出処理
  const queryExtraction = (
    searchConditions: SearchConditions | LocationQuery,
    fieldMapping: FieldMappingType,
    params: GetReportsParams
  ) => {
    for (const [key, value] of Object.entries(searchConditions)) {
      const normalKey = key.includes('-')
        ? key.replace(/-([a-z])/g, (_, char) => char.toUpperCase())
        : key

      const apiKey = fieldMapping[normalKey as keyof SearchConditions]
      if (!apiKey) continue

      if (apiKey === 'is-done') {
        params[apiKey] = value
        continue
      }

      if (apiKey === 'recording-date') {
        const parsed = dayjs(value, 'YYYY-MM-DD', true)
        if (!parsed.isValid()) {
          params[apiKey] = dayjs()
            .subtract(1, 'month')
            .startOf('day')
            .format('YYYY-MM-DD')
        } else {
          params[apiKey] = dayjs(value).format('YYYY-MM-DD')
        }
        continue
      }
      if (
        apiKey === 'scheduled-inspection-start' ||
        apiKey === 'scheduled-inspection-end'
      ) {
        if (value) {
          params[apiKey] = dayjs(value).format('YYYY-MM-DD')
        }
        continue
      }
      params[apiKey] = value
    }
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

  if (searchConditionKey) {
          const rawValue = query[queryApiKey]
          const adjustValue = Array.isArray(rawValue) ? rawValue[0] : rawValue
          if (adjustValue === null || adjustValue === undefined) {
            continue
          }

          if (
            searchConditionKey === 'isDone' &&
            (typeof adjustValue === 'boolean' ||
              ['true', 'false'].includes(adjustValue))
          ) {
            searchConditions.value[searchConditionKey] = adjustValue === 'true'
          } else if (searchConditionKey === 'recordingDate') {
            const adjustMonth = Array.isArray(rawValue) ? rawValue[0] : rawValue
            searchConditions.value[searchConditionKey] =
              dayjs(adjustMonth).toDate()
          } else if (
            searchConditionKey === 'scheduledInspectionStart' ||
            searchConditionKey === 'scheduledInspectionEnd'
          ) {
            const v = Array.isArray(rawValue) ? rawValue[0] : rawValue
            // URLからはYYYY-MMで来る想定なのでDateにして保持
            searchConditions.value[searchConditionKey] = dayjs(v).toDate()
          } else if (
            searchConditionKey === 'orderCode' ||
            searchConditionKey === 'siteId'
          ) {
            searchConditions.value[searchConditionKey] = String(rawValue)
          }
        }
      }
    }
  }

  // ヘルパー関数：日付値のフォーマット
  const formatDateValue = (
    value: string | Date | undefined,
    defaultOnInvalid = true
  ): string | undefined => {
    const v = Array.isArray(value) ? value[0] : value
    if (!v) {
      return defaultOnInvalid
        ? dayjs().subtract(1, 'month').startOf('day').format('YYYY-MM')
        : undefined
    }
    const parsed = dayjs(v)
    if (!parsed.isValid()) {
      return defaultOnInvalid
        ? dayjs().subtract(1, 'month').startOf('day').format('YYYY-MM')
        : undefined
    }
    return parsed.format('YYYY-MM')
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const baseData: GetReportsParams = {
      'recording-date':
        formatDateValue(searchConditions.recordingDate, true) || undefined,
      'order-code': searchConditions.orderCode,
      'site-id': searchConditions.siteId,
      'is-done': searchConditions.isDone,
      'scheduled-inspection-start': formatDateValue(
        searchConditions.scheduledInspectionStart as string | Date | undefined,
        false
      ),
      'scheduled-inspection-end': formatDateValue(
        searchConditions.scheduledInspectionEnd as string | Date | undefined,
        false
      ),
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
        } else if (key === 'is-done' && value !== null) {
          return String(value)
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
    queryExtraction,
  }
}
