import type { IndustryData } from '@/stores/industries/types'
import type {
  IndustryApiResponse,
  CreateIndustryRequest,
  UpdateIndustryRequest,
} from '@/stores/industries/types/api'

// 建設業種フォームの初期データ
export const initialIndustryFormData: IndustryData = {
  id: 0,
  code: '',
  name: '',
  createdAt: '',
  updatedAt: '',
}

export const useIndustryEditStore = defineStore('industryEdit', () => {
  const { get, post, put, delete: del } = useAuthenticatedFetch()
  const industry = ref<IndustryData>({ ...initialIndustryFormData })

  // 建設業種詳細取得（編集用）
  const getIndustryById = async (id: number) => {
    const response = await get<IndustryApiResponse>(`/v1/industries/${id}`)

    industry.value = {
      id: Number(response.id),
      code: response.code,
      name: response.name,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  // 建設業種作成
  const createIndustry = async () => {
    const industryData: CreateIndustryRequest = {
      code: industry.value.code,
      name: industry.value.name,
    }
    await post('/v1/industries', industryData)
  }

  // 建設業種更新
  const updateIndustry = async (id: number) => {
    const industryData: UpdateIndustryRequest = {
      code: industry.value.code,
      name: industry.value.name,
    }
    await put(`/v1/industries/${id}`, industryData)
  }

  // フォームデータをリセット
  const resetIndustry = () => {
    industry.value = { ...initialIndustryFormData }
  }

  // 建設業種削除
  const deleteIndustry = async (id: number) => {
    await del(`/v1/industries/${id}`)
  }

  return {
    // State
    industry,

    // Actions
    getIndustryById,
    createIndustry,
    updateIndustry,
    resetIndustry,
    deleteIndustry,
  }
})
