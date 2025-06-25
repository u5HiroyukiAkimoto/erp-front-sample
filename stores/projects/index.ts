import type { ProjectData } from '@/stores/projects/types'
import type { ProjectApiResponse } from '@/stores/projects/types/api'

export const useProjectStore = defineStore('project', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const projects = ref<ProjectData[]>([])

  const fetchProjects = async () => {
    const response = await $fetch<ProjectApiResponse[]>('/v1/projects', {
      method: 'GET',
      baseURL: BASE_URL,
    })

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
      createdAt: project.created_at,
      updatedAt: project.updated_at,
    }))
  }

  return {
    projects,
    fetchProjects,
  }
})
