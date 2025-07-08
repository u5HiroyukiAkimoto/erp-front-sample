import type { LocationQuery } from 'vue-router'
import type { SearchUsers } from '@/components/containers/employees/types/search'

export const useEmployeeSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchUsers>
  ) => {
    // URLクエリから検索条件を復元
    if (query.fullName && typeof query.fullName === 'string') {
      searchConditions.value.fullName = query.fullName
    }
    if (query.email && typeof query.email === 'string') {
      searchConditions.value.email = query.email
    }
    if (query.authorityGroup && typeof query.authorityGroup === 'string') {
      searchConditions.value.authorityGroup = query.authorityGroup
    }
  }

  const buildQueryParams = (searchConditions: SearchUsers) => {
    const params = new URLSearchParams()

    if (searchConditions.fullName) {
      params.append('fullName', searchConditions.fullName)
    }
    if (searchConditions.email) {
      params.append('email', searchConditions.email)
    }
    if (searchConditions.authorityGroup) {
      params.append('authorityGroup', searchConditions.authorityGroup)
    }

    return params.toString()
  }

  const updateUrlQuery = (searchConditions: SearchUsers) => {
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
