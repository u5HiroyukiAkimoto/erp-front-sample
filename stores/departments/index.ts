import type { DepartmentData } from '@/stores/departments/types'
import type { DepartmentsApiResponse } from '@/stores/departments/types/api'

export const useDepartmentStore = defineStore('department', () => {
  const { get } = useAuthenticatedFetch()
  const departments = ref<DepartmentData[]>([])

  // 部門一覧取得
  const fetchDepartments = async () => {
    const response = await get<DepartmentsApiResponse[]>('/v1/departments')

    departments.value = response.map((department) => ({
      id: Number(department.id), // string から number に変換
      code: department.code,
      name: department.name,
      abbreviation: department.abbreviation,
      locationId: department.location.id,
      locationName: department.location.name,
      createdAt: department.created_at,
      updatedAt: department.updated_at,
    }))
  }

  return {
    // State
    departments,

    // Actions
    fetchDepartments,
  }
})
