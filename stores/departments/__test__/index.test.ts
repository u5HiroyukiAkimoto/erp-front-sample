import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useDepartmentStore } from '~/stores/departments'
import type { DepartmentsApiResponse } from '~/stores/departments/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useDepartmentStore', () => {
  let store: ReturnType<typeof useDepartmentStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useDepartmentStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchDepartments', () => {
    const mockApiResponse: DepartmentsApiResponse[] = [
      {
        id: '1',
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
      },
      {
        id: '2',
        code: 1002,
        name: '営業部',
        abbreviation: '営業',
        location: {
          id: 2,
          code: 10002,
          name: '大阪支社',
        },
        created_at: '2023-01-02T00:00:00Z',
        updated_at: '2023-01-02T00:00:00Z',
      },
      {
        id: '3',
        code: 1003,
        name: 'マーケティング部',
        abbreviation: 'マーケ',
        location: {
          id: 1,
          code: 10001,
          name: '東京本社',
        },
        created_at: '2023-01-03T00:00:00Z',
        updated_at: '2023-01-03T00:00:00Z',
      },
    ]

    it('部門一覧を正常に取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchDepartments()

      expect(mockGet).toHaveBeenCalledWith('/v1/departments')
      expect(store.departments).toHaveLength(3)
      expect(store.departments[0]).toEqual({
        id: 1, // string から number に変換されている
        code: 1001,
        name: '開発部',
        abbreviation: '開発',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-01T00:00:00Z',
        updatedAt: '2023-01-01T00:00:00Z',
      })
      expect(store.departments[1]).toEqual({
        id: 2,
        code: 1002,
        name: '営業部',
        abbreviation: '営業',
        locationId: 2,
        locationName: '大阪支社',
        createdAt: '2023-01-02T00:00:00Z',
        updatedAt: '2023-01-02T00:00:00Z',
      })
      expect(store.departments[2]).toEqual({
        id: 3,
        code: 1003,
        name: 'マーケティング部',
        abbreviation: 'マーケ',
        locationId: 1,
        locationName: '東京本社',
        createdAt: '2023-01-03T00:00:00Z',
        updatedAt: '2023-01-03T00:00:00Z',
      })
    })

    it('空配列が返された場合、departmentsが空になる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchDepartments()

      expect(mockGet).toHaveBeenCalledWith('/v1/departments')
      expect(store.departments).toHaveLength(0)
    })

    it('APIエラーが発生した場合、エラーが伝播される', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchDepartments()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/departments')
    })

    it('レスポンスのidがstring型からnumber型に正しく変換される', async () => {
      const responseWithStringId: DepartmentsApiResponse[] = [
        {
          id: '999',
          code: 9999,
          name: 'テスト部門',
          abbreviation: 'テスト',
          location: {
            id: 1,
            code: 10001,
            name: 'テスト拠点',
          },
          created_at: '2023-12-31T23:59:59Z',
          updated_at: '2023-12-31T23:59:59Z',
        },
      ]
      mockGet.mockResolvedValue(responseWithStringId)

      await store.fetchDepartments()

      expect(store.departments[0].id).toBe(999)
      expect(typeof store.departments[0].id).toBe('number')
    })
  })

  describe('初期状態', () => {
    it('departments配列が空で初期化される', () => {
      expect(store.departments).toEqual([])
    })
  })
})
