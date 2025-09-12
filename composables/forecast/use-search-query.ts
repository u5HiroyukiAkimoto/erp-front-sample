import dayjs from 'dayjs'
import type { LocationQuery } from 'vue-router'
import type { SearchConditions } from '~/components/containers/forecast/types/search'

// ヘルパー関数：日付値のフォーマット
const formatDateValue = (
  value: string | Date | undefined
): string | undefined => {
  return value ? dayjs(value).format('YYYY-MM-DD') : undefined
}

export const useForecastSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchConditions>
  ) => {
    // URLクエリから検索条件を復元
    if (query['department-id'] && typeof query['department-id'] === 'string') {
      searchConditions.value.departmentId = Number(query['department-id'])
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
  }

  const buildQueryParams = (searchConditions: SearchConditions) => {
    const params = new URLSearchParams()

    if (searchConditions.departmentId !== null) {
      params.append('department-id', searchConditions.departmentId.toString())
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
