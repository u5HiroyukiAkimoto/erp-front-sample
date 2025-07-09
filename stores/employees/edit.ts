import type { employeeEditData } from '@/components/containers/employees/edit/types'
import type {
  GetEmployeeResponse,
  CreateEmployeeRequest,
} from '@/stores/employees/types/api'

export const initialEmployeesFormData: employeeEditData = {
  id: 0,
  number: null,
  lastName: '',
  firstName: '',
  email: '',
  isActive: true,
  departmentIds: null,
  roleId: null,
}

export const useEmployeeEditStore = defineStore('employeeEdit', () => {
  const { get, post } = useAuthenticatedFetch()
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
      roleId: response.role_group?.id ?? null,
    }
  }

  const resetEmployee = () => {
    employee.value = { ...initialEmployeesFormData }
  }

  const generateEmployeeData = (): CreateEmployeeRequest => {
    if (!employee.value) {
      throw new Error('Employee data is not initialized')
    }

    const requestData: CreateEmployeeRequest = {
      number: employee.value.number ?? 0,
      last_name: employee.value.lastName,
      first_name: employee.value.firstName,
      email: employee.value.email,
      department_ids: employee.value.departmentIds ?? [],
    }

    // role_idがnullでない場合のみ追加
    if (employee.value.roleId !== null) {
      requestData.role_id = employee.value.roleId
    }

    return requestData
  }

  const createEmployee = async () => {
    const postData = generateEmployeeData()
    await post<GetEmployeeResponse>('/v1/employees', postData)
  }

  return {
    employee,
    resetEmployee,
    getEmployeeById,
    createEmployee,
  }
})
