import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useEmployeeEditStore } from '~/stores/employees/edit'
import type { GetEmployeeResponse } from '~/stores/employees/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useEmployeeEditStore', () => {
  let store: ReturnType<typeof useEmployeeEditStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useEmployeeEditStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('getEmployeeById', () => {
    const mockApiResponse: GetEmployeeResponse = {
      id: 1,
      number: 1001,
      last_name: '田中',
      first_name: '太郎',
      email: 'tanaka@example.com',
      is_active: true,
      departments: [
        {
          id: 1,
          code: 'DEV',
          name: '開発部',
          abbreviation: '開発',
        },
        {
          id: 2,
          code: 'SALES',
          name: '営業部',
          abbreviation: '営業',
        },
      ],
    }

    it('指定されたIDの社員を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const employeeId = 1

      await store.getEmployeeById(employeeId)

      expect(mockGet).toHaveBeenCalledWith('/v1/employees/1')
      expect(store.employee).toEqual({
        id: 1,
        number: 1001,
        lastName: '田中',
        firstName: '太郎',
        email: 'tanaka@example.com',
        isActive: true,
        departments: [
          {
            id: 1,
            code: 'DEV',
            name: '開発部',
            abbreviation: '開発',
          },
          {
            id: 2,
            code: 'SALES',
            name: '営業部',
            abbreviation: '営業',
          },
        ],
      })
    })

    it('異なるIDで複数回呼び出すと最新のデータに更新される', async () => {
      // 最初の呼び出し
      mockGet.mockResolvedValueOnce(mockApiResponse)
      await store.getEmployeeById(1)
      expect(store.employee?.id).toBe(1)

      // 2回目の呼び出し（異なるデータ）
      const newMockResponse: GetEmployeeResponse = {
        id: 2,
        number: 1002,
        last_name: '佐藤',
        first_name: '花子',
        email: 'sato@example.com',
        is_active: false,
        departments: [
          {
            id: 3,
            code: 'MKTG',
            name: 'マーケティング部',
            abbreviation: 'マーケ',
          },
        ],
      }
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.getEmployeeById(2)

      expect(mockGet).toHaveBeenCalledWith('/v1/employees/2')
      expect(store.employee).toEqual({
        id: 2,
        number: 1002,
        lastName: '佐藤',
        firstName: '花子',
        email: 'sato@example.com',
        isActive: false,
        departments: [
          {
            id: 3,
            code: 'MKTG',
            name: 'マーケティング部',
            abbreviation: 'マーケ',
          },
        ],
      })
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('Employee not found')
      mockGet.mockRejectedValue(mockError)

      await expect(store.getEmployeeById(999)).rejects.toThrow(
        'Employee not found'
      )
      expect(mockGet).toHaveBeenCalledWith('/v1/employees/999')
    })

    it('部署が空配列の社員データも正しく処理できる', async () => {
      const mockResponseWithoutDepartments: GetEmployeeResponse = {
        id: 3,
        number: 1003,
        last_name: '鈴木',
        first_name: '三郎',
        email: 'suzuki@example.com',
        is_active: true,
        departments: [],
      }
      mockGet.mockResolvedValue(mockResponseWithoutDepartments)

      await store.getEmployeeById(3)

      expect(store.employee).toEqual({
        id: 3,
        number: 1003,
        lastName: '鈴木',
        firstName: '三郎',
        email: 'suzuki@example.com',
        isActive: true,
        departments: [],
      })
    })
  })

  describe('初期状態', () => {
    it('employeeがundefinedで初期化される', () => {
      expect(store.employee).toBeUndefined()
    })
  })
})
