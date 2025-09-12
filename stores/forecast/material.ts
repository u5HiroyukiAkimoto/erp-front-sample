import type { LocationQuery } from 'vue-router'
import type { MaterialData } from '@/stores/forecast/types'
import type {
  MaterialApiResponse,
  UpdateMaterialRequest,
} from '@/stores/forecast/types/api'

// 原材料の初期データ
export const initialMaterialFormData: MaterialData = {
  id: 0,
  departmentId: 0,
  departmentName: '',
  recordingDate: '',
  startAmount: 0,
  debitsAmount: 0,
  stockAmount: 0,
  unpaidAmount: 0,
  endAmount: 0,
  summaryAmount: 0,
  createdAt: '',
  updatedAt: '',
}

export const useForecastMaterialStore = defineStore('forecastMaterial', () => {
  const { get, put } = useAuthenticatedFetch()
  const materials = ref<MaterialData>({ ...initialMaterialFormData })

  const fetchForecastsMaterial = async (query?: LocationQuery) => {
    if (!query || Object.keys(query).length === 0) {
      return
    }

    const responseMaterial = await get<MaterialApiResponse[]>(
      '/v1/material-predictions',
      { params: query }
    )

    if (!responseMaterial.length) {
      throw new Error('原価予測データが存在しません')
    }

    const material = responseMaterial[0]

    materials.value = {
      id: Number(material.id),
      departmentId: Number(material.department.id),
      departmentName: material.department.name,
      recordingDate: material.recording_date,
      startAmount: material.start_amount,
      debitsAmount: material.debits_amount,
      stockAmount: material.stock_amount,
      unpaidAmount: material.unpaid_amount,
      endAmount: material.end_amount,
      summaryAmount: material.summary_amount,
      createdAt: material.created_at,
      updatedAt: material.updated_at,
    }
  }

  const validationMaterials = computed(() => {
    const m = materials.value
    return Number(m.stockAmount) === 0 || Number(m.endAmount) === 0
  })

  const updateForecastsMaterial = async (materialId: number) => {
    if (materialId <= 0) return

    // 原材料
    const materialData: UpdateMaterialRequest = {
      stock_amount: materials.value.stockAmount,
      end_amount: materials.value.endAmount,
    }
    await put(`/v1/material-predictions/${materialId}`, materialData)
  }

  return {
    materials,
    validationMaterials,
    fetchForecastsMaterial,
    updateForecastsMaterial,
  }
})
