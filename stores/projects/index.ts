import type { ProjectData } from '@/stores/projects/types'
import type { ProjectApiResponse } from '@/stores/projects/types/api'

export const useProjectStore = defineStore('project', () => {
  const { get } = useAuthenticatedFetch()
  const projects = ref<ProjectData[]>([])

  const fetchProjects = async () => {
    const response = await get<ProjectApiResponse[]>('/v1/projects')

    projects.value = response.map((project) => ({
      id: Number(project.id),
      code: project.code,
      name: project.name,
      // MEMO: departmentは部門テーブルとプロジェクトテーブルで一体多の関係のため配列で来る可能性がある
      department: {
        id: project.department.id,
        code: project.department.code,
        name: project.department.name,
      },
      targetGrossProfitRate: Number(project.target_gross_profit_rate),
      targetOrdinaryProfitRate: Number(project.target_ordinary_profit_rate),
      isSbRelated: project.is_sb_related,
      createdAt: project.created_at,
      updatedAt: project.updated_at,
    }))
  }

  return {
    projects,
    fetchProjects,
  }
})
