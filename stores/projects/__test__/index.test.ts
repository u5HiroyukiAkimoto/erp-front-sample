import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useProjectStore } from '~/stores/projects'
import type { ProjectApiResponse } from '~/stores/projects/types/api'

// useAuthenticatedFetchのモック
const mockGet = vi.fn()
const mockUseAuthenticatedFetch = {
  get: mockGet,
}

vi.mock('~/composables/use-authenticated-fetch', () => ({
  useAuthenticatedFetch: () => mockUseAuthenticatedFetch,
}))

describe('useProjectStore', () => {
  let store: ReturnType<typeof useProjectStore>

  beforeEach(() => {
    setActivePinia(createPinia())
    store = useProjectStore()
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  describe('fetchProjects', () => {
    const mockApiResponse: ProjectApiResponse[] = [
      {
        id: '1',
        code: 'PROJ001',
        name: 'プロジェクトA',
        department: {
          id: 1,
          code: 1,
          name: '開発部',
        },
        target_gross_profit_rate: 20.5,
        target_ordinary_profit_rate: 15.3,
        is_sb_related: true,
        created_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-02T00:00:00Z',
      },
      {
        id: '2',
        code: 'PROJ002',
        name: 'プロジェクトB',
        department: {
          id: 2,
          code: 2,
          name: '営業部',
        },
        target_gross_profit_rate: 18.0,
        target_ordinary_profit_rate: 12.5,
        is_sb_related: false,
        created_at: '2024-02-01T00:00:00Z',
        updated_at: '2024-02-02T00:00:00Z',
      },
    ]

    it('プロジェクト一覧を取得できる', async () => {
      mockGet.mockResolvedValue(mockApiResponse)

      await store.fetchProjects()

      expect(mockGet).toHaveBeenCalledWith('/v1/projects')
      expect(store.projects).toHaveLength(2)
      expect(store.projects[0]).toEqual({
        id: 1,
        code: 'PROJ001',
        name: 'プロジェクトA',
        department: {
          id: 1,
          code: 1,
          name: '開発部',
        },
        targetGrossProfitRate: 20.5,
        targetOrdinaryProfitRate: 15.3,
        isSbRelated: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
      })
      expect(store.projects[1]).toEqual({
        id: 2,
        code: 'PROJ002',
        name: 'プロジェクトB',
        department: {
          id: 2,
          code: 2,
          name: '営業部',
        },
        targetGrossProfitRate: 18.0,
        targetOrdinaryProfitRate: 12.5,
        isSbRelated: false,
        createdAt: '2024-02-01T00:00:00Z',
        updatedAt: '2024-02-02T00:00:00Z',
      })
    })

    it('空配列のレスポンスを正しく処理できる', async () => {
      mockGet.mockResolvedValue([])

      await store.fetchProjects()

      expect(mockGet).toHaveBeenCalledWith('/v1/projects')
      expect(store.projects).toHaveLength(0)
    })

    it('APIエラーが発生した場合はエラーを再スローする', async () => {
      const mockError = new Error('API Error')
      mockGet.mockRejectedValue(mockError)

      await expect(store.fetchProjects()).rejects.toThrow('API Error')
      expect(mockGet).toHaveBeenCalledWith('/v1/projects')
    })

    it('複数回fetchProjectsを呼び出した場合、最新のデータでprojectsが更新される', async () => {
      // 最初の呼び出し
      mockGet.mockResolvedValueOnce(mockApiResponse)
      await store.fetchProjects()
      expect(store.projects).toHaveLength(2)

      // 2回目の呼び出し（異なるデータ）
      const newMockResponse: ProjectApiResponse[] = [
        {
          id: '3',
          code: 'PROJ003',
          name: 'プロジェクトC',
          department: {
            id: 3,
            code: 3,
            name: 'マーケティング部',
          },
          target_gross_profit_rate: 22.0,
          target_ordinary_profit_rate: 16.0,
          is_sb_related: true,
          created_at: '2024-03-01T00:00:00Z',
          updated_at: '2024-03-01T00:00:00Z',
        },
      ]
      mockGet.mockResolvedValueOnce(newMockResponse)
      await store.fetchProjects()

      expect(store.projects).toHaveLength(1)
      expect(store.projects[0]).toEqual({
        id: 3,
        code: 'PROJ003',
        name: 'プロジェクトC',
        department: {
          id: 3,
          code: 3,
          name: 'マーケティング部',
        },
        targetGrossProfitRate: 22.0,
        targetOrdinaryProfitRate: 16.0,
        isSbRelated: true,
        createdAt: '2024-03-01T00:00:00Z',
        updatedAt: '2024-03-01T00:00:00Z',
      })
    })
  })

  describe('初期状態', () => {
    it('projectsが空配列で初期化される', () => {
      expect(store.projects).toEqual([])
    })
  })
})
