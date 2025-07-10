import type { DepartmentData } from '@/stores/departments/types'
import type { DepartmentsApiResponse } from '@/stores/departments/types/api'

export const useDepartmentStore = defineStore('department', () => {
  // const { get } = useAuthenticatedFetch()
  const departments = ref<DepartmentData[]>([])

  const fetchDepartments = async () => {
    // const response = await get<DepartmentsApiResponse[]>('/v1/departments')
    // APIがまだなので、仮のデータを使用
    const response = [
      {
        id: 1,
        code: 'HR',
        name: 'Human Resources',
        abbreviation: 'HR',
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-02T00:00:00Z',
      },
      {
        id: 2,
        code: 'IT',
        name: 'Information Technology',
        abbreviation: 'IT',
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-02T00:00:00Z',
      },
      {
        id: 3,
        code: 'FIN',
        name: 'Finance',
        abbreviation: 'FIN',
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-02T00:00:00Z',
      },
    ] as DepartmentsApiResponse[]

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
