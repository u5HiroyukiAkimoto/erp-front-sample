import type { SiteData } from '@/stores/sites/types'
import type { SiteApiResponse } from '@/stores/sites/types/api'

export const useSiteStore = defineStore('site', () => {
  const { get } = useAuthenticatedFetch()
  const sites = ref<SiteData[]>([])

  const fetchSites = async () => {
    const response = await get<SiteApiResponse[]>('/v1/sites')

    sites.value = response.map((site) => ({
      id: Number(site.id),
      code: site.code,
      createdAt: site.created_at,
      updatedAt: site.updated_at,
    }))
  }

  return {
    sites,
    fetchSites,
  }
})
