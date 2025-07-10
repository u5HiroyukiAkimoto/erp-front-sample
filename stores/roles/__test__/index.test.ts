import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useRoleStore } from '~/stores/roles'
import type { RolesApiResponse } from '~/stores/roles/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useRoleStore', () => {
  let store: ReturnType<typeof useRoleStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useRoleStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchRoles', () => {
    const mockApiResponse: RolesApiResponse[] = [
      {
        id: 1,
        name: '管理者',
        credit_debit_access: true,
        report_access: true,
        inventory_access: true,
        edit_order_access: true,
        transfer_order_access: true,
        corporate_master_access: true,
        department_master_access: true,
        budget_access: true,
        construction_access: true,
        storage_access: true,
        system_admin_access: true,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      },
      {
        id: 2,
        name: '一般ユーザー',
        credit_debit_access: false,
        report_access: true,
        inventory_access: true,
        edit_order_access: false,
        transfer_order_access: false,
        corporate_master_access: false,
        department_master_access: false,
        budget_access: false,
        construction_access: false,
        storage_access: true,
        system_admin_access: false,
        created_at: '2023-01-02T00:00:00Z',
        updated_at: '2023-01-02T00:00:00Z',
      },
    ]

    it('権限一覧を正常に取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchRoles()

      expect(mockGet).toHaveBeenCalledWith('/v1/roles')
      expect(store.roles).toHaveLength(2)
      expect(store.roles[0]).toEqual({
        id: 1,
        name: '管理者',
        creditDebitAccess: true,
        reportAccess: true,
        inventoryAccess: true,
        editOrderAccess: true,
        transferOrderAccess: true,
        corporateMasterAccess: true,
        departmentMasterAccess: true,
        budgetAccess: true,
        constructionAccess: true,
        storageAccess: true,
        systemAdminAccess: true,
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      })
      expect(store.roles[1]).toEqual({
        id: 2,
        name: '一般ユーザー',
        creditDebitAccess: false,
        reportAccess: true,
        inventoryAccess: true,
        editOrderAccess: false,
        transferOrderAccess: false,
        corporateMasterAccess: false,
        departmentMasterAccess: false,
        budgetAccess: false,
        constructionAccess: false,
        storageAccess: true,
        systemAdminAccess: false,
        createdAt: '2023-01-02T00:00:00Z',
        updatedAt: '2023-01-02T00:00:00Z',
      })
    })

    it('空の配列が返されても正常に処理される', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchRoles()

      expect(mockGet).toHaveBeenCalledWith('/v1/roles')
      expect(store.roles).toHaveLength(0)
      expect(store.roles).toEqual([])
    })

    it('APIエラーが発生した場合、エラーがスローされる', async () => {
      const errorMessage = 'API Error'
      mockGet.mockRejectedValue(new Error(errorMessage))

      await expect(store.fetchRoles()).rejects.toThrow(errorMessage)
      expect(mockGet).toHaveBeenCalledWith('/v1/roles')
    })
  })

  describe('初期状態', () => {
    it('rolesの初期値は空配列である', () => {
      expect(store.roles).toEqual([])
    })
  })
})
