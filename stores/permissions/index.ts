import type { RolesApiResponse } from '@/stores/roles/types/api'

export const usePermissionsStore = defineStore('permissions', () => {
  const userPermissions = ref<RolesApiResponse | null>(null)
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
      const response = await authenticatedFetch<RolesApiResponse>(
        '/v1/employees/me'
      )

      userPermissions.value = response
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
  const hasPermission = (permission: keyof RolesApiResponse): boolean => {
    if (!userPermissions.value) return false
    return Boolean(userPermissions.value[permission])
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

    if (path.startsWith('/employees')) {
      return canAccessDepartmentMaster.value
    }

    if (path.startsWith('/administrators')) {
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
    canAccessPage,
  }
})
