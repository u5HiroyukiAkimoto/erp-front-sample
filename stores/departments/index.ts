import type { DepartmentData } from '@/stores/departments/types'
import type { DepartmentsApiResponse } from '@/stores/departments/types/api'

export const useDepartmentStore = defineStore('department', () => {
  const { get } = useAuthenticatedFetch()
  const departments = ref<DepartmentData[]>([])

  const fetchDepartments = async () => {
    const response = await get<DepartmentsApiResponse[]>('/v1/departments')

    departments.value = response.map((department) => ({
      id: department.id,
      code: department.code,
      name: department.name,
      abbreviation: department.abbreviation,
      createdAt: department.created_at,
      updatedAt: department.updated_at,
    }))
  }

  return {
    departments,
    fetchDepartments,
  }
})
