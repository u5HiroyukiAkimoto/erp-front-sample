import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {
  useDepartmentEditStore,
  initialDepartmentFormData,
} from '~/stores/departments/edit'
import type { DepartmentApiResponse } from '~/stores/departments/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockPut = vi.fn()
const mockDel = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
  post: mockPost,
  put: mockPut,
  delete: mockDel,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useDepartmentEditStore', () => {
  let store: ReturnType<typeof useDepartmentEditStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useDepartmentEditStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('getDepartmentById', () => {
    const mockApiResponse: DepartmentApiResponse = {
      id: 1,
      code: 1001,
      name: '開発部',
      abbreviation: '開発',
      location: {
        id: 1,
        code: 10001,
        name: '東京本社',
      },
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z',
    }

    it('指定したIDの部門詳細を正常に取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.getDepartmentById(1)

      expect(mockGet).toHaveBeenCalledWith('/v1/departments/1')
      expect(store.department).toEqual({
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      })
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      const mockError = new Error('部門が見つかりません')
      mockGet.mockRejectedValue(mockError)

      await expect(store.getDepartmentById(999)).rejects.toThrow(
        '部門が見つかりません'
      )
      expect(mockGet).toHaveBeenCalledWith('/v1/departments/999')
    })
  })

  describe('createDepartment', () => {
    const mockSuccessResponse = {}

    it('部門を正常に作成できる', async () => {
      // 部門データをセット
      store.department = {
        id: 0,
        code: 1004,
        name: '人事部',
        abbreviation: '人事',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '',
        updatedAt: '',
      }

      mockPost.mockResolvedValue(mockSuccessResponse)

      await store.createDepartment()

      expect(mockPost).toHaveBeenCalledWith('/v1/departments', {
        code: 1004,
        name: '人事部',
        abbreviation: '人事',
        location_id: 1,
      })
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      // 部門データをセット
      store.department = {
        id: 0,
        code: 1004,
        name: '人事部',
        abbreviation: '人事',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '',
        updatedAt: '',
      }

      const mockError = new Error('部門コードが重複しています')
      mockPost.mockRejectedValue(mockError)

      await expect(store.createDepartment()).rejects.toThrow(
        '部門コードが重複しています'
      )
      expect(mockPost).toHaveBeenCalledWith('/v1/departments', {
        code: 1004,
        name: '人事部',
        abbreviation: '人事',
        location_id: 1,
      })
    })
  })

  describe('updateDepartment', () => {
    const mockSuccessResponse = {}

    it('部門を正常に更新できる', async () => {
      // 部門データをセット
      store.department = {
        id: 1,
        code: 1001,
        name: '開発部（更新済み）',
        abbreviation: '開発',
        locationId: 2,
        locationName: '大阪支社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      mockPut.mockResolvedValue(mockSuccessResponse)

      await store.updateDepartment(1)

      expect(mockPut).toHaveBeenCalledWith('/v1/departments/1', {
        code: 1001,
        name: '開発部（更新済み）',
        abbreviation: '開発',
        location_id: 2,
      })
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      // 部門データをセット
      store.department = {
        id: 999,
        code: 1001,
        name: '開発部（更新済み）',
        abbreviation: '開発',
        locationId: 2,
        locationName: '大阪支社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      }

      const mockError = new Error('部門が見つかりません')
      mockPut.mockRejectedValue(mockError)

      await expect(store.updateDepartment(999)).rejects.toThrow(
        '部門が見つかりません'
      )
      expect(mockPut).toHaveBeenCalledWith('/v1/departments/999', {
        code: 1001,
        name: '開発部（更新済み）',
        abbreviation: '開発',
        location_id: 2,
      })
    })
  })

  describe('deleteDepartment', () => {
    const mockSuccessResponse = {}

    it('部門を正常に削除できる', async () => {
      mockDel.mockResolvedValue(mockSuccessResponse)

      await store.deleteDepartment(1)

      expect(mockDel).toHaveBeenCalledWith('/v1/departments/1')
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      const mockError = new Error('部門が見つかりません')
      mockDel.mockRejectedValue(mockError)

      await expect(store.deleteDepartment(999)).rejects.toThrow(
        '部門が見つかりません'
      )
      expect(mockDel).toHaveBeenCalledWith('/v1/departments/999')
    })
  })

  describe('resetDepartment', () => {
    it('部門データをリセットできる', async () => {
      // 最初に部門データを設定
      const mockApiResponse: DepartmentApiResponse = {
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        location: {
          id: 1,
          code: 10001,
          name: '東京本社',
        },
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      }
      mockGet.mockResolvedValue(mockApiResponse)
      await store.getDepartmentById(1)

      // 部門データが設定されていることを確認
      expect(store.department).not.toBeNull()

      // リセット実行
      store.resetDepartment()

      // リセット後は初期データになることを確認
      expect(store.department).toEqual(initialDepartmentFormData)
    })
  })

  describe('初期状態', () => {
    it('departmentが初期データで初期化される', () => {
      expect(store.department).toEqual(initialDepartmentFormData)
    })
  })

  describe('initialDepartmentFormData', () => {
    it('フォームの初期データが正しく定義されている', () => {
      expect(initialDepartmentFormData).toEqual({
        id: 0,
        code: 0,
        name: '',
        abbreviation: '',
        locationId: 0,
        locationName: '',
        createdAt: '',
        updatedAt: '',
      })
    })
  })
})
