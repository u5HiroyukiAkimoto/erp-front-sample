import type {
  EmployeeDetailApiResponse,
  Role,
  PermissionKeys,
} from '@/stores/permissions/types/api'

export const usePermissionsStore = defineStore('permissions', () => {
  const userPermissions = ref<Role | null>(null)
  const lastFetchTime = ref<number | null>(null)

  // 5分間のキャッシュ
  const CACHE_DURATION = 5 * 60 * 1000

  const hasPermissions = computed(() => !!userPermissions.value)

  // 各権限のチェック関数
  const canAccessCreditDebit = computed(
    () => userPermissions.value?.credit_debit_access ?? false
  )
  const canAccessReport = computed(
    () => userPermissions.value?.report_access ?? false
  )
  const canAccessInventory = computed(
    () => userPermissions.value?.inventory_access ?? false
  )
  const canEditOrder = computed(
    () => userPermissions.value?.edit_order_access ?? false
  )
  const canTransferOrder = computed(
    () => userPermissions.value?.transfer_order_access ?? false
  )
  const canAccessCorporateMaster = computed(
    () => userPermissions.value?.corporate_master_access ?? false
  )
  const canAccessDepartmentMaster = computed(
    () => userPermissions.value?.department_master_access ?? false
  )
  const canAccessBudget = computed(
    () => userPermissions.value?.budget_access ?? false
  )
  const canAccessConstruction = computed(
    () => userPermissions.value?.construction_access ?? false
  )
  const canAccessStorage = computed(
    () => userPermissions.value?.storage_access ?? false
  )
  const canAccessSystemAdmin = computed(
    () => userPermissions.value?.system_admin_access ?? false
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

      userPermissions.value = response.role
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
