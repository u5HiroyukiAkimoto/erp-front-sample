import type { LocationQuery } from 'vue-router'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

export const useEmployeeSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchEmployees>
  ) => {
    // URLクエリから検索条件を復元
    if (query.full_name && typeof query.full_name === 'string') {
      searchConditions.value.fullName = query.full_name
    }
    if (query.email && typeof query.email === 'string') {
      searchConditions.value.email = query.email
    }
    if (query.authority_group && typeof query.authority_group === 'string') {
      searchConditions.value.authorityGroup = query.authority_group
    }
  }

  const buildQueryParams = (searchConditions: SearchEmployees) => {
    const params = new URLSearchParams()

    if (searchConditions.fullName) {
      params.append('full_name', searchConditions.fullName)
    }
    if (searchConditions.email) {
      params.append('email', searchConditions.email)
    }
    if (searchConditions.authorityGroup) {
      params.append('authority_group', searchConditions.authorityGroup)
    }

    return params.toString()
  }

  const updateUrlQuery = (searchConditions: SearchEmployees) => {
    const router = useRouter()
    const queryString = buildQueryParams(searchConditions)

    // クエリパラメータが空の場合はクエリをクリア
    const query = queryString
      ? Object.fromEntries(new URLSearchParams(queryString))
      : {}

    router.push({
      query,
    })
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
    updateUrlQuery,
  }
}
