import type { employeeEditData } from '@/components/containers/employees/edit/types'
import type { GetEmployeeResponse } from '@/stores/employees/types/api'

export const initialEmployeesFormData: employeeEditData = {
  id: 0,
  number: null,
  lastName: '',
  firstName: '',
  email: '',
  isActive: true,
  departmentIds: null,
  roleGroupId: null,
}

export const useEmployeeEditStore = defineStore('employeeEdit', () => {
  const { get } = useAuthenticatedFetch()
  const employee = ref<employeeEditData>()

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
      departmentIds: response.departments.map((dept) => dept.id),
      roleGroupId: response.role_group?.id ?? null,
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
