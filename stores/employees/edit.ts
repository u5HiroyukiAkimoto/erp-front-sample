import type { employeeData } from '@/components/containers/employees/types'
import type { GetEmployeeResponse } from '@/stores/employees/types/api'

export const initialEmployeesFormData: employeeData = {
  id: 0,
  number: 0,
  lastName: '',
  firstName: '',
  email: '',
  isActive: true,
  departments: [],
}

export const useEmployeeEditStore = defineStore('employeeEdit', () => {
  const { get } = useAuthenticatedFetch()
  const employee = ref<employeeData>()

  const getEmployeeById = async (employeeId: number) => {
    const response = await get<GetEmployeeResponse>(
      `/v1/employees/${employeeId}`
    )

    employee.value = {
      id: response.id,
      number: response.number,
      lastName: response.last_name,
      firstName: response.first_name,
      email: response.email,
      isActive: response.is_active,
      departments: response.departments,
    }
  }

  const resetEmployee = () => {
    employee.value = { ...initialEmployeesFormData }
  }

  return {
    employee,
    resetEmployee,
    getEmployeeById,
  }
})
