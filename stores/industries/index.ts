import type { IndustrieData } from '@/stores/industries/types'
import type { IndustrieApiResponse } from '@/stores/industries/types/api'

export const useIndustrieStore = defineStore('industrie', () => {
  const { get } = useAuthenticatedFetch()
  const industries = ref<IndustrieData[]>([])

  const fetchIndustries = async () => {
    const response = await get<IndustrieApiResponse[]>('/v1/industries')

    industries.value = response.map((industrie) => ({
      id: Number(industrie.id),
      code: industrie.code,
      name: industrie.name,
      // MEMO: departmentは部門テーブルとプロジェクトテーブルで一体多の関係のため配列で来る可能性がある
      department: {
        id: industrie.department.id,
        code: industrie.department.code,
        name: industrie.department.name,
      },
      targetGrossProfitRate: industrie.target_gross_profit_rate,
      targetOrdinaryProfitRate: industrie.target_ordinary_profit_rate,
      createdAt: industrie.created_at,
      updatedAt: industrie.updated_at,
    }))
  }

  return {
    industries,
    fetchIndustries,
  }
})
