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
