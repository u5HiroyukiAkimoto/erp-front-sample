import type { UserData } from '@/components/containers/employees/types'
import type { SearchUsers } from '@/components/containers/employees/types/search'
import type {
  GetEmployeesResponse,
  GetEmployeeResponse,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
  CommonSuccessResponse,
} from '@/stores/employees/types/api'

export const useEmployeeStore = defineStore('employee', () => {
  const { get, post, put } = useAuthenticatedFetch()
  const employees = ref<UserData[]>([])

  const fetchEmployees = async (searchQuery?: SearchUsers) => {
    // 検索パラメータがある場合はクエリパラメータとして付与
    let url = '/v1/employees'

    // 将来的に検索機能が追加された場合の対応
    if (searchQuery) {
      const params = new URLSearchParams()
      if (searchQuery.fullName) params.append('full_name', searchQuery.fullName)
      if (searchQuery.email) params.append('email', searchQuery.email)
      if (searchQuery.authorityGroup)
        params.append('authority_group', searchQuery.authorityGroup)

      const queryString = params.toString()
      if (queryString) {
        url += `?${queryString}`
      }
    }

    const response = await get<GetEmployeesResponse>(url)

    employees.value = response.map((employee) => ({
      id: employee.id,
      number: employee.number,
      last_name: employee.last_name,
      first_name: employee.first_name,
      email: employee.email,
      is_active: employee.is_active,
      departments: employee.departments,
    }))
  }

  const getEmployeeById = async (employeeId: number) => {
    const response = await get<GetEmployeeResponse>(
      `/v1/employees/${employeeId}`
    )
    return {
      id: response.id,
      number: response.number,
      last_name: response.last_name,
      first_name: response.first_name,
      email: response.email,
      is_active: response.is_active,
      departments: response.departments,
    }
  }

  const createEmployee = async (employeeData: CreateEmployeeRequest) => {
    await post<CommonSuccessResponse>('/v1/employees', employeeData)
  }

  const updateEmployee = async (
    employeeId: number,
    employeeData: UpdateEmployeeRequest
  ) => {
    await put<CommonSuccessResponse>(
      `/v1/employees/${employeeId}`,
      employeeData
    )
  }

  return {
    employees,
    fetchEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
  }
})
