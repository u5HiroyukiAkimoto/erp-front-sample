import type { RoleData } from '@/stores/roles/types'
import type {
  RolesApiResponse,
  CreateRoleRequest,
  UpdateRoleRequest,
} from '@/stores/roles/types/api'

type CommonSuccessResponse = Record<string, never>

export const initialRoleData: RoleData = {
  id: 0,
  name: '',
  creditDebitAccess: false,
  reportAccess: false,
  inventoryAccess: false,
  editOrderAccess: false,
  transferOrderAccess: false,
  corporateMasterAccess: false,
  departmentMasterAccess: false,
  budgetAccess: false,
  constructionAccess: false,
  storageAccess: false,
  systemAdminAccess: false,
  createdAt: '',
  updatedAt: '',
}

export const useEditRoleStore = defineStore('editRole', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const role = ref<RoleData>({ ...initialRoleData })

  // リセット機能
  const resetRole = () => {
    role.value = { ...initialRoleData }
  }

  // 詳細取得
  const getRoleById = async (roleId: number) => {
    const response = await get<RolesApiResponse>(`/v1/roles/${roleId}`)

    role.value = {
      id: response.id,
      name: response.name,
      creditDebitAccess: response.credit_debit_access,
      reportAccess: response.report_access,
      inventoryAccess: response.inventory_access,
      editOrderAccess: response.edit_order_access,
      transferOrderAccess: response.transfer_order_access,
      corporateMasterAccess: response.corporate_master_access,
      departmentMasterAccess: response.department_master_access,
      budgetAccess: response.budget_access,
      constructionAccess: response.construction_access,
      storageAccess: response.storage_access,
      systemAdminAccess: response.system_admin_access,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 新規作成
  const createRole = async (roleData: RoleData) => {
    const requestData: CreateRoleRequest = {
      name: roleData.name,
      credit_debit_access: roleData.creditDebitAccess,
      report_access: roleData.reportAccess,
      inventory_access: roleData.inventoryAccess,
      edit_order_access: roleData.editOrderAccess,
      transfer_order_access: roleData.transferOrderAccess,
      corporate_master_access: roleData.corporateMasterAccess,
      department_master_access: roleData.departmentMasterAccess,
      budget_access: roleData.budgetAccess,
      construction_access: roleData.constructionAccess,
      storage_access: roleData.storageAccess,
      system_admin_access: roleData.systemAdminAccess,
    }

    await post<CommonSuccessResponse>('/v1/roles', requestData)
  }

  // 更新
  const updateRole = async (roleId: number, roleData: RoleData) => {
    const requestData: UpdateRoleRequest = {
      name: roleData.name,
      credit_debit_access: roleData.creditDebitAccess,
      report_access: roleData.reportAccess,
      inventory_access: roleData.inventoryAccess,
      edit_order_access: roleData.editOrderAccess,
      transfer_order_access: roleData.transferOrderAccess,
      corporate_master_access: roleData.corporateMasterAccess,
      department_master_access: roleData.departmentMasterAccess,
      budget_access: roleData.budgetAccess,
      construction_access: roleData.constructionAccess,
      storage_access: roleData.storageAccess,
      system_admin_access: roleData.systemAdminAccess,
    }

    await put<CommonSuccessResponse>(`/v1/roles/${roleId}`, requestData)
  }

  // 削除
  const deleteRole = async (roleId: number) => {
    await del<CommonSuccessResponse>(`/v1/roles/${roleId}`)
  }

  return {
    role,
    resetRole,
    getRoleById,
    createRole,
    updateRole,
    deleteRole,
  }
})
