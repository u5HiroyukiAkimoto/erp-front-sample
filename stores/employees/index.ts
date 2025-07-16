import type { employeeData } from '@/components/containers/employees/types'
import type { SearchEmployees } from '@/components/containers/employees/types/search'
import type { GetEmployeesResponse } from '@/stores/employees/types/api'

export const useEmployeeStore = defineStore('employee', () => {
  const { get } = useAuthenticatedFetch()
  const employees = ref<employeeData[]>([])

  const fetchEmployees = async (searchQuery?: SearchEmployees) => {
    // 検索パラメータがある場合はクエリパラメータとして付与
    let url = '/v1/employees'

    // 将来的に検索機能が追加された場合の対応
    if (searchQuery) {
      const params = new URLSearchParams()
      if (searchQuery.departmentId !== null)
        params.append('department-id', searchQuery.departmentId.toString())
      if (searchQuery.lastName) params.append('last-name', searchQuery.lastName)
      if (searchQuery.firstName)
        params.append('first-name', searchQuery.firstName)
      if (searchQuery.email) params.append('email', searchQuery.email)
      if (searchQuery.roleId)
        params.append('role-id', searchQuery.roleId.toString())
      if (searchQuery.remarks) params.append('remarks', searchQuery.remarks)

      const queryString = params.toString()
      if (queryString) {
        url += `?${queryString}`
      }
    }

    const response = await get<GetEmployeesResponse>(url)

    employees.value = response.map((employee) => ({
      id: employee.id,
      number: employee.number,
      lastName: employee.last_name,
      firstName: employee.first_name,
      email: employee.email,
      isActive: employee.is_active,
      departments: employee.departments,
      role: employee.role,
      remarks: employee.remarks,
    }))
  }

  return {
    employees,
    fetchEmployees,
  }
})
