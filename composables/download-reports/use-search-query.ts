import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type { SearchConditions } from '@/components/containers/download-reports/types/search'

// ヘルパー関数：日付値のフォーマット
const formatDateValue = (
  value: string | Date | undefined
): string | undefined => {
  return value ? dayjs(value).format('YYYY-MM-DD') : undefined
}

export const useDownloadReportsSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリから検索条件を復元
    if (query['department-ids']) {
      if (Array.isArray(query['department-ids'])) {
        // クエリが複数指定されてる場合 ?department-ids=1&department-id=2
        searchConditions.value.departmentIds = query['department-ids']
          .map((id) => Number(id))
          .filter((n) => !isNaN(n))
      } else if (typeof query['department-ids'] === 'string') {
        // 単一指定の場合 ?department-ids=1
        const num = Number(query['department-ids'])
        searchConditions.value.departmentIds = isNaN(num) ? null : [num]
      }
    }
    if (
      query['recording-date'] &&
      typeof query['recording-date'] === 'string'
    ) {
      const date = dayjs(query['recording-date'], 'YYYY-MM-DD')
      if (date.isValid()) {
        searchConditions.value.recordingDate = date.toDate()
      }
    }

    if (query['location-id'] && typeof query['location-id'] === 'string') {
      const num = Number(query['location-id'])
      searchConditions.value.locationId = isNaN(num) ? null : num
    }
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const params = new URLSearchParams()

    if (searchConditions.departmentIds !== null) {
      params.append('department-ids', searchConditions.departmentIds.toString())
    }

    if (searchConditions.locationId !== null) {
      params.append('location-id', searchConditions.locationId.toString())
    }
    if (searchConditions.recordingDate) {
      params.append(
        'recording-date',
        formatDateValue(searchConditions.recordingDate)!
      )
    }

    return params.toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}

export const useDownloadReportsCreditSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリから検索条件を復元
    if (query['department-ids']) {
      if (Array.isArray(query['department-ids'])) {
        // クエリが複数指定されてる場合 ?department-ids=1&department-ids=2
        searchConditions.value.departmentIds = query['department-ids']
          .map((id) => Number(id))
          .filter((n) => !isNaN(n))
      } else if (typeof query['department-ids'] === 'string') {
        // 単一指定の場合 ?department-ids=1
        const num = Number(query['department-ids'])
        searchConditions.value.departmentIds = isNaN(num) ? null : [num]
      }
    }
    if (
      query['recording-date'] &&
      typeof query['recording-date'] === 'string'
    ) {
      const date = dayjs(query['recording-date'], 'YYYY-MM-DD')
      if (date.isValid()) {
        searchConditions.value.recordingDate = date.toDate()
      }
    }

    if (query['location-id'] && typeof query['location-id'] === 'string') {
      const num = Number(query['location-id'])
      searchConditions.value.locationId = isNaN(num) ? null : num
    }
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const params = new URLSearchParams()

    if (searchConditions.departmentIds !== null) {
      params.append('department-ids', searchConditions.departmentIds.toString())
    }

    if (searchConditions.locationId !== null) {
      params.append('location-id', searchConditions.locationId.toString())
    }
    if (searchConditions.recordingDate) {
      params.append(
        'recording-date',
        formatDateValue(searchConditions.recordingDate)!
      )
    }

    return params.toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
