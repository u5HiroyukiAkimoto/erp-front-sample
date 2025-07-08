import type { LocationQuery } from 'vue-router'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

export const useEmployeeSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchEmployees>
  ) => {
    // URLクエリから検索条件を復元
    if (query.department_id && typeof query.department_id === 'string') {
      searchConditions.value.departmentId = Number(query.department_id)
    }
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

    if (searchConditions.departmentId) {
      params.append('department_id', searchConditions.departmentId.toString())
    }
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

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
