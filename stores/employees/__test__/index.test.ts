import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useEmployeeStore } from '~/stores/employees'
import type { GetEmployeesResponse } from '~/stores/employees/types/api'
import type { SearchEmployees } from '@/components/containers/employees/types/search'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useEmployeeStore', () => {
  let store: ReturnType<typeof useEmployeeStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useEmployeeStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchEmployees', () => {
    const mockApiResponse: GetEmployeesResponse = [
      {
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
        ],
        role: {
          id: 1,
          name: 'admin',
        },
        remarks: '',
      },
      {
        id: 2,
        number: 1002,
        last_name: '佐藤',
        first_name: '花子',
        email: 'sato@example.com',
        is_active: false,
        departments: [
          {
            id: 2,
            code: 'SALES',
            name: '営業部',
            abbreviation: '営業',
          },
          {
            id: 3,
            code: 'MKTG',
            name: 'マーケティング部',
            abbreviation: 'マーケ',
          },
        ],
        role: {
          id: 2,
          name: 'user',
        },
        remarks: 'テスト備考',
      },
    ]

    it('検索パラメータなしで社員一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchEmployees()

      expect(mockGet).toHaveBeenCalledWith('/v1/employees')
      expect(store.employees).toHaveLength(2)
      expect(store.employees[0]).toEqual({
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
        ],
        role: {
          id: 1,
          name: 'admin',
        },
        remarks: '',
      })
      expect(store.employees[1]).toEqual({
        id: 2,
        number: 1002,
        lastName: '佐藤',
        firstName: '花子',
        email: 'sato@example.com',
        isActive: false,
        departments: [
          {
            id: 2,
            code: 'SALES',
            name: '営業部',
            abbreviation: '営業',
          },
          {
            id: 3,
            code: 'MKTG',
            name: 'マーケティング部',
            abbreviation: 'マーケ',
          },
        ],
        role: {
          id: 2,
          name: 'user',
        },
        remarks: 'テスト備考',
      })
    })

    it('氏名で検索して社員一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '田中',
        firstName: '',
        email: '',
        roleId: null,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith(
        '/v1/employees?last-name=%E7%94%B0%E4%B8%AD'
      )
      expect(store.employees).toHaveLength(2)
    })

    it('メールアドレスで検索して社員一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '',
        firstName: '',
        email: 'tanaka@example.com',
        roleId: null,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith(
        '/v1/employees?email=tanaka%40example.com'
      )
      expect(store.employees).toHaveLength(2)
    })

    it('権限グループで検索して社員一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '',
        firstName: '',
        email: '',
        roleId: 1,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith('/v1/employees?role-id=1')
      expect(store.employees).toHaveLength(2)
    })

    it('複数の検索パラメータで社員一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '田中',
        firstName: '',
        email: 'tanaka@example.com',
        roleId: 1,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith(
        '/v1/employees?last-name=%E7%94%B0%E4%B8%AD&email=tanaka%40example.com&role-id=1'
      )
      expect(store.employees).toHaveLength(2)
    })

    it('空の検索パラメータの場合はクエリパラメータを付与しない', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '',
        firstName: '',
        email: '',
        roleId: null,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith('/v1/employees')
      expect(store.employees).toHaveLength(2)
    })

    it('一部のパラメータが空の場合は設定されたもののみクエリパラメータに付与する', async () => {
      mockGet.mockResolvedValue(mockApiResponse)
      const searchQuery: SearchEmployees = {
        departmentId: null,
        lastName: '田中',
        firstName: '',
        email: '',
        roleId: 1,
        remarks: '',
      }

      await store.fetchEmployees(searchQuery)

      expect(mockGet).toHaveBeenCalledWith(
        '/v1/employees?last-name=%E7%94%B0%E4%B8%AD&role-id=1'
      )
      expect(store.employees).toHaveLength(2)
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchEmployees()

      expect(mockGet).toHaveBeenCalledWith('/v1/employees')
      expect(store.employees).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchEmployees()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/employees')
    })

    it('複数回fetchEmployeesを呼び出した場合、最新のデータでemployeesが更新される', async () => {
      // 最初の呼び出し
      mockGet.mockResolvedValueOnce(mockApiResponse)
      await store.fetchEmployees()
      expect(store.employees).toHaveLength(2)

      // 2回目の呼び出し（異なるデータ）
      const newMockResponse: GetEmployeesResponse = [
        {
          id: 3,
          number: 1003,
          last_name: '鈴木',
          first_name: '三郎',
          email: 'suzuki@example.com',
          is_active: true,
          departments: [],
          role: {
            id: 1,
            name: 'admin',
          },
          remarks: '',
        },
      ]
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.fetchEmployees()

      expect(store.employees).toHaveLength(1)
      expect(store.employees[0]).toEqual({
        id: 3,
        number: 1003,
        lastName: '鈴木',
        firstName: '三郎',
        email: 'suzuki@example.com',
        isActive: true,
        departments: [],
        role: {
          id: 1,
          name: 'admin',
        },
        remarks: '',
      })
    })
  })

  describe('初期状態', () => {
    it('employeesが空配列で初期化される', () => {
      expect(store.employees).toEqual([])
    })
  })
})
