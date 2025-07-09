import type { RoleData } from '@/stores/roles/types'
import type { RolesApiResponse } from '@/stores/roles/types/api'

export const useRoleStore = defineStore('role', () => {
  const { get } = useAuthenticatedFetch()
  const roles = ref<RoleData[]>([])

  const fetchRoles = async () => {
    const response = await get<RolesApiResponse[]>('/v1/roles')

    roles.value = response.map((role) => ({
      id: role.id,
      name: role.name,
      financeAccess: role.finance_access,
      orderProjectAccess: role.order_project_access,
      mastersAccess: role.masters_access,
      storageAccess: role.storage_access,
      constructionAccess: role.construction_access,
      systemAdminAccess: role.system_admin_access,
      createdAt: role.created_at,
      updatedAt: role.updated_at,
    }))
  }

  return {
    roles,
    fetchRoles,
  }
})
