import type { BranchesData } from '@/stores/branches/types'
import type { BranchesApiResponse } from '@/stores/branches/types/api'
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useAuthenticatedFetch } from '@/composables/use-authenticated-fetch'

export const useBranchStore = defineStore('branch', () => {
  const { get } = useAuthenticatedFetch()
  const branches = ref<BranchesData[]>([])

  const fetchBranches = async () => {
    try {
      const response = await get<BranchesApiResponse[]>('/v1/branches')

      branches.value = response.map((branch) => ({
        id: Number(branch.id),
        code: branch.code,
        name: branch.name,
        createdAt: branch.created_at,
        updatedAt: branch.updated_at,
      }))
    } catch (error) {
      console.warn('API呼び出し失敗。仮データを使用します。', error)

      // 仮データをセット
      branches.value = [
        {
          id: 1,
          code: '001',
          name: '東京本社',
          createdAt: '2025-01-01',
          updatedAt: '2025-01-02',
        },
        {
          id: 2,
          code: '002',
          name: '大阪支社',
          createdAt: '2025-01-03',
          updatedAt: '2025-01-04',
        },
      ]
    }
  }

  return {
    branches,
    fetchBranches,
  }
})
