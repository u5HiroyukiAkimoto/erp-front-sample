import type { SiteData } from '@/stores/sites/types'
import type { SiteApiResponse } from '@/stores/sites/types/api'

export const useSiteStore = defineStore('site', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const sites = ref<SiteData[]>([])

  const fetchSites = async () => {
    const response = await $fetch<SiteApiResponse[]>('/v1/sites', {
      method: 'GET',
      baseURL: BASE_URL,
    })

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
