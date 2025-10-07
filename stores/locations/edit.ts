import type { LocationData } from '@/stores/locations/types'
import type {
  LocationApiResponse,
  CreateLocationRequest,
  UpdateLocationRequest,
} from '@/stores/locations/types/api'

// 拠点フォームの初期データ
export const initialLocationFormData: LocationData = {
  id: 0,
  code: 0,
  name: '',
  createdAt: '',
  updatedAt: '',
}

export const useLocationEditStore = defineStore('locationEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const location = ref<LocationData>({ ...initialLocationFormData })

  // 拠点詳細取得（編集用）
  const getLocationById = async (id: number) => {
    const response = await get<LocationApiResponse>(`/v1/locations/${id}`)

    location.value = {
      id: response.id,
      code: response.code,
      name: response.name,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 拠点作成
  const createLocation = async () => {
    const locationData: CreateLocationRequest = {
      code: location.value.code,
      name: location.value.name,
    }
    await post('/v1/locations', locationData)
  }

  // 拠点更新
  const updateLocation = async (id: number) => {
    const locationData: UpdateLocationRequest = {
      code: location.value.code,
      name: location.value.name,
    }
    await put(`/v1/locations/${id}`, locationData)
  }

  // フォームデータをリセット
  const resetLocation = () => {
    location.value = { ...initialLocationFormData }
  }

  // 拠点削除
  const deleteLocation = async (id: number) => {
    await del(`/v1/locations/${id}`)
  }

  return {
    // State
    location,

    // Actions
    getLocationById,
    createLocation,
    updateLocation,
    resetLocation,
    deleteLocation,
  }
})
