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
  createdAt: '',
  updatedAt: '',
}

export const useDepartmentEditStore = defineStore('departmentEdit', () => {
  const { get, post, put } = useAuthenticatedFetch()
  const department = ref<DepartmentData>({ ...initialDepartmentFormData })

  // 部門詳細取得（編集用）
  const getDepartmentById = async (id: number) => {
    const response = await get<DepartmentApiResponse>(`/v1/departments/${id}`)

    department.value = {
      id: response.id,
      code: response.code,
      name: response.name,
      abbreviation: response.abbreviation,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 部門作成
  const createDepartment = async (departmentData: CreateDepartmentRequest) => {
    await post('/v1/departments', departmentData)
  }

  // 部門更新
  const updateDepartment = async (
    id: number,
    departmentData: UpdateDepartmentRequest
  ) => {
    await put(`/v1/departments/${id}`, departmentData)
  }

  // フォームデータをリセット
  const resetDepartment = () => {
    department.value = { ...initialDepartmentFormData }
  }

  return {
    // State
    department,

    // Actions
    getDepartmentById,
    createDepartment,
    updateDepartment,
    resetDepartment,
  }
})
