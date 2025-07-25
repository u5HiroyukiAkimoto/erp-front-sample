import type { IndustryData } from '@/stores/industries/types'
import type { IndustryApiResponse } from '@/stores/industries/types/api'

export const useIndustryStore = defineStore('industry', () => {
  const { get } = useAuthenticatedFetch()
  const industries = ref<IndustryData[]>([])

  const fetchIndustries = async () => {
    const response = await get<IndustryApiResponse[]>('/v1/industries')

    industries.value = response.map((industry) => ({
      id: Number(industry.id),
      code: industry.code,
      name: industry.name,
      createdAt: industry.created_at,
      updatedAt: industry.updated_at,
    }))
  }

  return {
    industries,
    fetchIndustries,
  }
})
