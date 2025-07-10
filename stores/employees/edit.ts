import type {
  EmployeeEditData,
  EmployeeDisplayData,
} from '@/components/containers/employees/edit/types'
import type {
  GetEmployeeResponse,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
} from '@/stores/employees/types/api'

export const initialEmployeesFormData: EmployeeEditData = {
  id: 0,
  number: null,
  lastName: '',
  firstName: '',
  email: '',
  isActive: true,
  departmentIds: null,
  roleId: null,
  remarks: '',
}

export const useEmployeeEditStore = defineStore('employeeEdit', () => {
  const { get, post, put } = useAuthenticatedFetch()
  const employee = ref<EmployeeEditData>()
  const employeeDisplay = ref<EmployeeDisplayData>()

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
      roleId: response.role_group?.id ?? null, // FIXME: ロールグループの取得を追加
      remarks: response.remarks || '',
    }
  }

  const getEmployeeByIdForDisplay = async (employeeId: number) => {
    const response = await get<GetEmployeeResponse>(
      `/v1/employees/${employeeId}`
    )

    employeeDisplay.value = {
      id: response.id,
      number: response.number,
      lastName: response.last_name,
      firstName: response.first_name,
      email: response.email,
      isActive: response.is_active,
      departments: response.departments,
      roleGroup: response.role_group ?? null, // FIXME: ロールグループの取得を追加
      remarks: response.remarks || '',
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
      role_id: employee.value.roleId ?? null, // FIXME: 選択されていない場合デフォルト値を入れる
      remarks: employee.value.remarks,
    }

    return requestData
  }

  const generateEmployeeUpdateData = (): UpdateEmployeeRequest => {
    if (!employee.value) {
      throw new Error('Employee data is not initialized')
    }

    const requestData: UpdateEmployeeRequest = {
      number: employee.value.number ?? 0,
      last_name: employee.value.lastName,
      first_name: employee.value.firstName,
      email: employee.value.email,
      is_active: employee.value.isActive ?? true, // FIXME: formからの値を使用
      department_ids: employee.value.departmentIds ?? [],
      role_id: employee.value.roleId ?? null, // FIXME: 選択されていない場合デフォルト値を入れる
      remarks: employee.value.remarks,
    }

    return requestData
  }

  const updateEmployee = async (employeeId: number) => {
    const putData = generateEmployeeUpdateData()
    await put<GetEmployeeResponse>(`/v1/employees/${employeeId}`, putData)
  }

  const createEmployee = async () => {
    const postData = generateEmployeeData()
    await post<GetEmployeeResponse>('/v1/employees', postData)
  }

  return {
    employee,
    employeeDisplay,
    resetEmployee,
    getEmployeeById,
    getEmployeeByIdForDisplay,
    createEmployee,
    updateEmployee,
  }
})
