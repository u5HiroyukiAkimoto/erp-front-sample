import type { LocationQuery } from 'vue-router'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

export const useEmployeeSearchQuery = () => {
  const setSearchConditionsFromQuery = (
    query: LocationQuery,
    searchConditions: Ref<SearchEmployees>
  ) => {
    // URLクエリから検索条件を復元
    if (query['department-id'] && typeof query['department-id'] === 'string') {
      searchConditions.value.departmentId = Number(query['department-id'])
    }
    if (query['last-name'] && typeof query['last-name'] === 'string') {
      searchConditions.value.lastName = query['last-name']
    }
    if (query['first-name'] && typeof query['first-name'] === 'string') {
      searchConditions.value.firstName = query['first-name']
    }
    if (query.email && typeof query.email === 'string') {
      searchConditions.value.email = query.email
    }
    if (query['role-id'] && typeof query['role-id'] === 'string') {
      searchConditions.value.roleId = Number(query['role-id'])
    }
    if (query.remarks && typeof query.remarks === 'string') {
      searchConditions.value.remarks = query.remarks
    }
  }

  const buildQueryParams = (searchConditions: SearchEmployees) => {
    const params = new URLSearchParams()

    if (searchConditions.departmentId !== null) {
      params.append('department-id', searchConditions.departmentId.toString())
    }
    if (searchConditions.lastName) {
      params.append('last-name', searchConditions.lastName)
    }
    if (searchConditions.firstName) {
      params.append('first-name', searchConditions.firstName)
    }
    if (searchConditions.email) {
      params.append('email', searchConditions.email)
    }
    if (searchConditions.roleId) {
      params.append('role-id', searchConditions.roleId.toString())
    }
    if (searchConditions.remarks) {
      params.append('remarks', searchConditions.remarks)
    }

    return params.toString()
  }

  return {
    buildQueryParams,
    setSearchConditionsFromQuery,
  }
}
