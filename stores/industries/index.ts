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
      createdAt: industrie.created_at,
      updatedAt: industrie.updated_at,
    }))
  }

  return {
    industries,
    fetchIndustries,
  }
})
