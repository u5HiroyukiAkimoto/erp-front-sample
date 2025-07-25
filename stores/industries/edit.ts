import type { IndustrieData } from '@/stores/industries/types'
import type {
  IndustrieApiResponse,
  CreateIndustrieRequest,
  UpdateIndustrieRequest,
} from '@/stores/industries/types/api'

// 建設業種フォームの初期データ
export const initialIndustrieFormData: IndustrieData = {
  id: 0,
  code: '',
  name: '',
  createdAt: '',
  updatedAt: '',
}

export const useIndustrieEditStore = defineStore('industrieEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const industrie = ref<IndustrieData>({ ...initialIndustrieFormData })

  // 建設業種詳細取得（編集用）
  const getIndustrieById = async (id: number) => {
    const response = await get<IndustrieApiResponse>(`/v1/industries/${id}`)

    industrie.value = {
      id: Number(response.id),
      code: response.code,
      name: response.name,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 建設業種作成
  const createIndustrie = async () => {
    const industrieData: CreateIndustrieRequest = {
      code: industrie.value.code,
      name: industrie.value.name,
    }
    await post('/v1/industries', industrieData)
  }

  // 建設業種更新
  const updateIndustrie = async (id: number) => {
    const industrieData: UpdateIndustrieRequest = {
      code: industrie.value.code,
      name: industrie.value.name,
    }
    await put(`/v1/industries/${id}`, industrieData)
  }

  // フォームデータをリセット
  const resetIndustrie = () => {
    industrie.value = { ...initialIndustrieFormData }
  }

  // 建設業種削除
  const deleteIndustrie = async (id: number) => {
    await del(`/v1/industries/${id}`)
  }

  return {
    // State
    industrie,

    // Actions
    getIndustrieById,
    createIndustrie,
    updateIndustrie,
    resetIndustrie,
    deleteIndustrie,
  }
})
