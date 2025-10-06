import type { DepartmentData } from '@/stores/departments/types'
import type {
  DepartmentApiResponse,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
} from '@/stores/departments/types/api'

// 部門フォームの初期データ
export const initialDepartmentFormData: DepartmentData = {
  id: 0,
  code: 0,
  name: '',
  abbreviation: '',
  locationId: 0,
  locationName: '',
  createdAt: '',
  updatedAt: '',
}

export const useDepartmentEditStore = defineStore('departmentEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const department = ref<DepartmentData>({ ...initialDepartmentFormData })

  // 部門詳細取得（編集用）
  const getDepartmentById = async (id: number) => {
    const response = await get<DepartmentApiResponse>(`/v1/departments/${id}`)

    department.value = {
      id: response.id,
      code: response.code,
      name: response.name,
      abbreviation: response.abbreviation,
      locationId: response.location.id,
      locationName: response.location.name,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 部門作成
  const createDepartment = async () => {
    const departmentData: CreateDepartmentRequest = {
      code: department.value.code,
      name: department.value.name,
      abbreviation: department.value.abbreviation,
      location_id: department.value.locationId,
    }
    await post('/v1/departments', departmentData)
  }

  // 部門更新
  const updateDepartment = async (id: number) => {
    const departmentData: UpdateDepartmentRequest = {
      code: department.value.code,
      name: department.value.name,
      abbreviation: department.value.abbreviation,
      location_id: department.value.locationId,
    }
    await put(`/v1/departments/${id}`, departmentData)
  }

  // フォームデータをリセット
  const resetDepartment = () => {
    department.value = { ...initialDepartmentFormData }
  }

  // 部門削除
  const deleteDepartment = async (id: number) => {
    await del(`/v1/departments/${id}`)
  }

  return {
    // State
    department,

    // Actions
    getDepartmentById,
    createDepartment,
    updateDepartment,
    resetDepartment,
    deleteDepartment,
  }
})
