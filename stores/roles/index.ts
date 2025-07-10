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
      creditDebitAccess: role.credit_debit_access,
      reportAccess: role.report_access,
      inventoryAccess: role.inventory_access,
      editOrderAccess: role.edit_order_access,
      transferOrderAccess: role.transfer_order_access,
      corporateMasterAccess: role.corporate_master_access,
      departmentMasterAccess: role.department_master_access,
      budgetAccess: role.budget_access,
      constructionAccess: role.construction_access,
      storageAccess: role.storage_access,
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
