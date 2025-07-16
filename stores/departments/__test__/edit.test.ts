import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import {
  useDepartmentEditStore,
  initialDepartmentFormData,
} from '~/stores/departments/edit'
import type {
  DepartmentApiResponse,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
} from '~/stores/departments/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockPost = vi.fn()
const mockPut = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
  post: mockPost,
  put: mockPut,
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
      created_at: '2023-01-01T00:00:00Z',
      updated_at: '2023-01-01T00:00:00Z',
    }

    it('指定したIDの部門詳細を正常に取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      const result = await store.getDepartmentById(1)

      expect(mockGet).toHaveBeenCalledWith('/v1/departments/1')
      expect(store.department).toEqual({
        id: 1,
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      })
      expect(result).toEqual(store.department)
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
    const mockCreateRequest: CreateDepartmentRequest = {
      code: 1004,
      name: '人事部',
      abbreviation: '人事',
    }

    const mockSuccessResponse = {}

    it('部門を正常に作成できる', async () => {
      mockPost.mockResolvedValue(mockSuccessResponse)

      await store.createDepartment(mockCreateRequest)

      expect(mockPost).toHaveBeenCalledWith(
        '/v1/departments',
        mockCreateRequest
      )
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      const mockError = new Error('部門コードが重複しています')
      mockPost.mockRejectedValue(mockError)

      await expect(store.createDepartment(mockCreateRequest)).rejects.toThrow(
        '部門コードが重複しています'
      )
      expect(mockPost).toHaveBeenCalledWith(
        '/v1/departments',
        mockCreateRequest
      )
    })
  })

  describe('updateDepartment', () => {
    const mockUpdateRequest: UpdateDepartmentRequest = {
      code: 1001,
      name: '開発部（更新済み）',
      abbreviation: '開発',
    }

    const mockSuccessResponse = {}

    it('部門を正常に更新できる', async () => {
      mockPut.mockResolvedValue(mockSuccessResponse)

      await store.updateDepartment(1, mockUpdateRequest)

      expect(mockPut).toHaveBeenCalledWith(
        '/v1/departments/1',
        mockUpdateRequest
      )
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      const mockError = new Error('部門が見つかりません')
      mockPut.mockRejectedValue(mockError)

      await expect(
        store.updateDepartment(999, mockUpdateRequest)
      ).rejects.toThrow('部門が見つかりません')
      expect(mockPut).toHaveBeenCalledWith(
        '/v1/departments/999',
        mockUpdateRequest
      )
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
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      }
      mockGet.mockResolvedValue(mockApiResponse)
      await store.getDepartmentById(1)

      // 部門データが設定されていることを確認
      expect(store.department).not.toBeNull()

      // リセット実行
      store.resetDepartment()

      // リセット後はnullになることを確認
      expect(store.department).toBeNull()
    })
  })

  describe('初期状態', () => {
    it('departmentがnullで初期化される', () => {
      expect(store.department).toBeNull()
    })
  })

  describe('initialDepartmentFormData', () => {
    it('フォームの初期データが正しく定義されている', () => {
      expect(initialDepartmentFormData).toEqual({
        code: 0,
        name: '',
        abbreviation: '',
      })
    })
  })
})
