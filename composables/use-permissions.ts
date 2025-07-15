import type { PermissionKey } from '@/stores/permissions/types'

// ナビゲーションアイテムの型定義
type NavigationItem = {
  path?: string
  requiredPermission?: PermissionKey
  requiredPermissions?: PermissionKey[]
  [key: string]: unknown
}

/**
 * 権限管理用のComposable
 * UIコンポーネント内で権限チェックを簡単に行えるようにします
 */
export const usePermissions = () => {
  const permissionsStore = usePermissionsStore()
  const {
    userPermissions,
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
  } = storeToRefs(permissionsStore)

  const {
    fetchUserPermissions,
    refreshPermissions,
    clearPermissions,
    hasPermission,
    canAccessPage,
  } = permissionsStore

  /**
   * 権限を保証して実行する関数
   * 権限がない場合はエラーを投げる
   */
  const requirePermission = async (
    permission: PermissionKey
  ): Promise<void> => {
    if (!hasPermissions.value) {
      await fetchUserPermissions()
    }

    if (!hasPermission(permission)) {
      throw new Error(`必要な権限がありません: ${permission}`)
    }
  }

  /**
   * 複数の権限のうち、いずれかを持っているかチェック
   */
  const hasAnyPermission = (permissions: PermissionKey[]): boolean => {
    return permissions.some((permission) => hasPermission(permission))
  }

  /**
   * 複数の権限をすべて持っているかチェック
   */
  const hasAllPermissions = (permissions: PermissionKey[]): boolean => {
    return permissions.every((permission) => hasPermission(permission))
  }

  /**
   * 権限に基づいてナビゲーションアイテムをフィルタリング
   */
  const filterNavigationItems = (items: NavigationItem[]): NavigationItem[] => {
    if (!hasPermissions.value) return []

    return items.filter((item) => {
      if (item.requiredPermission) {
        return hasPermission(item.requiredPermission)
      }
      if (item.requiredPermissions) {
        return hasAnyPermission(item.requiredPermissions)
      }
      if (item.path) {
        return canAccessPage(item.path)
      }
      return true
    })
  }

  /**
   * 権限情報を取得し、権限がない場合は指定されたページにリダイレクト
   */
  const ensurePermissionOrRedirect = async (
    permission: PermissionKey,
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

  return {
    // State
    userPermissions,
    hasPermissions,

    // Permission getters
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
    requirePermission,
    hasAnyPermission,
    hasAllPermissions,
    filterNavigationItems,
    ensurePermissionOrRedirect,
  }
}
