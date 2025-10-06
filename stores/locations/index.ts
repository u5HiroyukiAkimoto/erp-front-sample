import type { LocationData } from '@/stores/locations/types'
import type { LocationsApiResponse } from '@/stores/locations/types/api'

export const useLocationStore = defineStore('location', () => {
  const { get } = useAuthenticatedFetch()
  const locations = ref<LocationData[]>([])

  // 拠点一覧取得
  const fetchLocations = async () => {
    const response = await get<LocationsApiResponse[]>('/v1/locations')

    locations.value = response.map((location) => ({
      id: location.id,
      code: location.code,
      name: location.name,
      createdAt: location.created_at,
      updatedAt: location.updated_at,
    }))
  }

  return {
    // State
    locations,

    // Actions
    fetchLocations,
  }
})
