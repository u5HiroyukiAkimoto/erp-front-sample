import type {
  EmployeeDetailApiResponse,
  RoleCamelCase,
  PermissionKeys,
  PermissionsRole,
} from '@/stores/permissions/types/api'

export const usePermissionsStore = defineStore('permissions', () => {
  const userPermissions = ref<RoleCamelCase | null>(null)
  const lastFetchTime = ref<number | null>(null)

  // 5分間のキャッシュ
  const CACHE_DURATION = 5 * 60 * 1000

  // APIレスポンスをキャメルケースに変換する関数
  const convertRoleToCamelCase = (role: PermissionsRole): RoleCamelCase => {
    return {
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
    }
  }

  const hasPermissions = computed(() => !!userPermissions.value)

  // 各権限のチェック関数
  const canAccessCreditDebit = computed(
    () => userPermissions.value?.creditDebitAccess ?? false
  )
  const canAccessReport = computed(
    () => userPermissions.value?.reportAccess ?? false
  )
  const canAccessInventory = computed(
    () => userPermissions.value?.inventoryAccess ?? false
  )
  const canEditOrder = computed(
    () => userPermissions.value?.editOrderAccess ?? false
  )
  const canTransferOrder = computed(
    () => userPermissions.value?.transferOrderAccess ?? false
  )
  const canAccessCorporateMaster = computed(
    () => userPermissions.value?.corporateMasterAccess ?? false
  )
  const canAccessDepartmentMaster = computed(
    () => userPermissions.value?.departmentMasterAccess ?? false
  )
  const canAccessBudget = computed(
    () => userPermissions.value?.budgetAccess ?? false
  )
  const canAccessConstruction = computed(
    () => userPermissions.value?.constructionAccess ?? false
  )
  const canAccessStorage = computed(
    () => userPermissions.value?.storageAccess ?? false
  )
  const canAccessSystemAdmin = computed(
    () => userPermissions.value?.systemAdminAccess ?? false
  )

  const fetchUserPermissions = async (): Promise<void> => {
    // キャッシュが有効な場合は再取得しない
    if (
      lastFetchTime.value &&
      Date.now() - lastFetchTime.value < CACHE_DURATION
    ) {
      return
    }

    try {
      const { authenticatedFetch } = useAuthenticatedFetch()
      const response = await authenticatedFetch<EmployeeDetailApiResponse>(
        '/v1/employees/me'
      )

      userPermissions.value = convertRoleToCamelCase(response.role)
      lastFetchTime.value = Date.now()
    } catch (error) {
      console.error('権限情報の取得に失敗しました:', error)
      throw error
    }
  }

  // 権限の強制再取得
  const refreshPermissions = async (): Promise<void> => {
    lastFetchTime.value = null
    await fetchUserPermissions()
  }

  // 権限情報をクリア
  const clearPermissions = (): void => {
    userPermissions.value = null
    lastFetchTime.value = null
  }

  // 特定の権限を確認する汎用関数
  const hasPermission = (permission: PermissionKeys): boolean => {
    if (!userPermissions.value) return false
    return Boolean(userPermissions.value[permission])
  }

  // 複数の権限のうち、いずれかを持っているかチェック
  const hasAnyPermission = (permissions: PermissionKeys[]): boolean => {
    return permissions.some((permission) => hasPermission(permission))
  }

  // 複数の権限をすべて持っているかチェック
  const hasAllPermissions = (permissions: PermissionKeys[]): boolean => {
    return permissions.every((permission) => hasPermission(permission))
  }

  // 権限を保証して実行する関数
  const requirePermission = async (
    permission: PermissionKeys
  ): Promise<void> => {
    if (!hasPermissions.value) {
      await fetchUserPermissions()
    }

    if (!hasPermission(permission)) {
      throw new Error(`必要な権限がありません: ${permission}`)
    }
  }

  // 権限情報を取得し、権限がない場合は指定されたページにリダイレクト
  const ensurePermissionOrRedirect = async (
    permission: PermissionKeys,
    redirectPath: string = '/'
  ): Promise<boolean> => {
    try {
      if (!hasPermissions.value) {
        await fetchUserPermissions()
      }

      if (!hasPermission(permission)) {
        await navigateTo(redirectPath)
        return false
      }

      return true
    } catch (error) {
      console.error('権限確認中にエラーが発生しました:', error)
      await navigateTo(redirectPath)
      return false
    }
  }

  // ページアクセス権限のチェック
  const canAccessPage = (path: string): boolean => {
    if (!userPermissions.value) return false

    // パスに基づいて権限をチェック
    if (path.startsWith('/transactions')) {
      return canAccessCreditDebit.value
    }

    if (path.startsWith('/orders')) {
      return canEditOrder.value
    }

    if (path.startsWith('/orders/merge')) {
      return canTransferOrder.value
    }

    if (path.startsWith('/employees')) {
      return canAccessCorporateMaster.value
    }

    if (path.startsWith('/roles')) {
      return canAccessSystemAdmin.value
    }

    // デフォルトでは基本的なページにアクセス可能
    return true
  }

  return {
    // State
    userPermissions: readonly(userPermissions),
    lastFetchTime: readonly(lastFetchTime),

    // Getters
    hasPermissions,
    canAccessCreditDebit,
    canAccessReport,
    canAccessInventory,
    canEditOrder,
    canTransferOrder,
    canAccessCorporateMaster,
    canAccessDepartmentMaster,
    canAccessBudget,
    canAccessConstruction,
    canAccessStorage,
    canAccessSystemAdmin,

    // Actions
    fetchUserPermissions,
    refreshPermissions,
    clearPermissions,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    requirePermission,
    ensurePermissionOrRedirect,
    canAccessPage,
  }
})
