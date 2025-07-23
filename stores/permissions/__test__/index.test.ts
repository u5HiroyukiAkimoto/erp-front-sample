import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePermissionsStore } from '@/stores/permissions'
import type {
  EmployeeDetailApiResponse,
  PermissionsRole,
} from '@/stores/permissions/types/api'

// useAuthenticatedFetchのモック
const mockAuthenticatedFetch = vi.fn()
vi.mock('@/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => ({
    authenticatedFetch: mockAuthenticatedFetch,
  }),
}))

describe('usePermissionsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  const mockPermissionsRole: PermissionsRole = {
    id: 1,
    name: 'テスト権限',
    credit_debit_access: true,
    report_access: false,
    inventory_access: true,
    edit_order_access: false,
    transfer_order_access: true,
    corporate_master_access: false,
    department_master_access: true,
    budget_access: false,
    construction_access: true,
    storage_access: false,
    system_admin_access: true,
  }

  const mockEmployeeResponse: EmployeeDetailApiResponse = {
    id: 1,
    number: 12345,
    last_name: 'テスト',
    first_name: '太郎',
    email: 'test@example.com',
    departments: [
      {
        id: 1,
        code: 'TEST',
        name: 'テスト部署',
        abbreviation: 'テスト',
      },
    ],
    is_active: true,
    role: mockPermissionsRole,
    remarks: null,
    created_at: '2023-01-01T00:00:00Z',
    updated_at: '2023-01-01T00:00:00Z',
  }

  describe('初期状態', () => {
    it('初期値が正しく設定されている', () => {
      const store = usePermissionsStore()

      expect(store.userPermissions).toBeNull()
      expect(store.hasPermissions).toBe(false)
      expect(store.canAccessCreditDebit).toBe(false)
    })
  })

  describe('fetchUserPermissions', () => {
    it('権限情報を正常に取得できる', async () => {
      mockAuthenticatedFetch.mockResolvedValue(mockEmployeeResponse)

      const store = usePermissionsStore()
      await store.fetchUserPermissions()

      expect(store.userPermissions).toEqual({
        id: 1,
        name: 'テスト権限',
        creditDebitAccess: true,
        reportAccess: false,
        inventoryAccess: true,
        editOrderAccess: false,
        transferOrderAccess: true,
        corporateMasterAccess: false,
        departmentMasterAccess: true,
        budgetAccess: false,
        constructionAccess: true,
        storageAccess: false,
        systemAdminAccess: true,
      })
      expect(store.hasPermissions).toBe(true)
      expect(store.canAccessCreditDebit).toBe(true)
      expect(store.canAccessReport).toBe(false)
    })

    it('エラー時に適切に処理される', async () => {
      const error = new Error('API Error')
      mockAuthenticatedFetch.mockRejectedValue(error)

      const store = usePermissionsStore()

      await expect(store.fetchUserPermissions()).rejects.toThrow('API Error')
      expect(store.userPermissions).toBeNull()
    })
  })

  describe('canAccessPage', () => {
    beforeEach(async () => {
      mockAuthenticatedFetch.mockResolvedValue(mockEmployeeResponse)
      const store = usePermissionsStore()
      await store.fetchUserPermissions()
    })

    it('/transactionsページのアクセス権限を正しく判定する', () => {
      const store = usePermissionsStore()
      expect(store.canAccessPage('/transactions')).toBe(true)
      expect(store.canAccessPage('/transactions/credit')).toBe(true)
    })

    it('/ordersページのアクセス権限を正しく判定する', () => {
      const store = usePermissionsStore()
      expect(store.canAccessPage('/orders')).toBe(false) // edit_order_access: false
    })

    it('/employeesページのアクセス権限を正しく判定する', () => {
      const store = usePermissionsStore()
      expect(store.canAccessPage('/masters/employees')).toBe(true) // system_admin_access: true
    })

    it('その他のページは基本的にアクセス可能', () => {
      const store = usePermissionsStore()
      expect(store.canAccessPage('/')).toBe(true)
      expect(store.canAccessPage('/other-page')).toBe(true)
    })

    describe('/orders/merge (原価移動) のアクセス権限', () => {
      it('オーダー一覧・検索の権限なし + 原価移動の権限ありの場合、アクセス可能', async () => {
        const mockRoleWithTransferOnly: PermissionsRole = {
          ...mockPermissionsRole,
          edit_order_access: false, // オーダー一覧・検索の権限なし
          transfer_order_access: true, // 原価移動の権限あり
        }

        const mockResponseWithTransferOnly: EmployeeDetailApiResponse = {
          ...mockEmployeeResponse,
          role: mockRoleWithTransferOnly,
        }

        mockAuthenticatedFetch.mockResolvedValue(mockResponseWithTransferOnly)
        const store = usePermissionsStore()
        await store.fetchUserPermissions()

        expect(store.canAccessPage('/orders/merge')).toBe(true)
      })

      it('オーダー一覧・検索の権限あり + 原価移動の権限なしの場合、アクセス不可', async () => {
        const mockRoleWithEditOnly: PermissionsRole = {
          ...mockPermissionsRole,
          edit_order_access: true, // オーダー一覧・検索の権限あり
          transfer_order_access: false, // 原価移動の権限なし
        }

        const mockResponseWithEditOnly: EmployeeDetailApiResponse = {
          ...mockEmployeeResponse,
          role: mockRoleWithEditOnly,
        }

        mockAuthenticatedFetch.mockResolvedValue(mockResponseWithEditOnly)
        const store = usePermissionsStore()
        await store.fetchUserPermissions()

        expect(store.canAccessPage('/orders/merge')).toBe(false)
      })

      it('オーダー一覧・検索の権限あり + 原価移動の権限ありの場合、アクセス可能', async () => {
        const mockRoleWithBoth: PermissionsRole = {
          ...mockPermissionsRole,
          edit_order_access: true, // オーダー一覧・検索の権限あり
          transfer_order_access: true, // 原価移動の権限あり
        }

        const mockResponseWithBoth: EmployeeDetailApiResponse = {
          ...mockEmployeeResponse,
          role: mockRoleWithBoth,
        }

        mockAuthenticatedFetch.mockResolvedValue(mockResponseWithBoth)
        const store = usePermissionsStore()
        await store.fetchUserPermissions()

        expect(store.canAccessPage('/orders/merge')).toBe(true)
      })

      it('両方の権限なしの場合、アクセス不可', async () => {
        const mockRoleWithNeither: PermissionsRole = {
          ...mockPermissionsRole,
          edit_order_access: false, // オーダー一覧・検索の権限なし
          transfer_order_access: false, // 原価移動の権限なし
        }

        const mockResponseWithNeither: EmployeeDetailApiResponse = {
          ...mockEmployeeResponse,
          role: mockRoleWithNeither,
        }

        mockAuthenticatedFetch.mockResolvedValue(mockResponseWithNeither)
        const store = usePermissionsStore()
        await store.fetchUserPermissions()

        expect(store.canAccessPage('/orders/merge')).toBe(false)
      })
    })
  })

  describe('clearPermissions', () => {
    it('権限情報をクリアできる', async () => {
      mockAuthenticatedFetch.mockResolvedValue(mockEmployeeResponse)

      const store = usePermissionsStore()
      await store.fetchUserPermissions()

      expect(store.hasPermissions).toBe(true)

      store.clearPermissions()

      expect(store.userPermissions).toBeNull()
      expect(store.hasPermissions).toBe(false)
    })
  })

  describe('refreshPermissions', () => {
    it('権限情報を強制的に再取得できる', async () => {
      mockAuthenticatedFetch.mockResolvedValue(mockEmployeeResponse)

      const store = usePermissionsStore()

      // 最初の取得
      await store.fetchUserPermissions()
      expect(mockAuthenticatedFetch).toHaveBeenCalledTimes(1)

      // 強制再取得
      await store.refreshPermissions()
      expect(mockAuthenticatedFetch).toHaveBeenCalledTimes(2)
    })
  })
})
