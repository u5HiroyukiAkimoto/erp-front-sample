import type { RoleData } from '@/stores/roles/types'
import type { RolesApiResponse } from '@/stores/roles/types/api'

export const useProjectStore = defineStore('project', () => {
  const { get } = useAuthenticatedFetch()
  const roles = ref<RoleData[]>([])

  const fetchRoles = async () => {
    const response = await get<RolesApiResponse[]>('/v1/roles')

    roles.value = response.map((project) => ({
      id: project.id,
      name: project.name,
      financeAccess: project.finance_access,
      orderProjectAccess: project.order_project_access,
      mastersAccess: project.masters_access,
      storageAccess: project.storage_access,
      constructionAccess: project.construction_access,
      systemAdminAccess: project.system_admin_access,
      createdAt: project.created_at,
      updatedAt: project.updated_at,
    }))
  }

  return {
    roles,
    fetchRoles,
  }
})
