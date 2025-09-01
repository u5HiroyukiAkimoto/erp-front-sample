import type { LocationQuery } from 'vue-router'
import type {
  CostData,
  MaterialData,
  OutsourcingData,
} from '@/stores/forecast/types'
import type {
  CostApiResponse,
  MaterialApiResponse,
  OutsourcingApiResponse,
} from '@/stores/forecast/types/api'

// 連絡表の初期データ
export const initialCostFormData: CostData = {
  id: 0,
  departmentId: 0,
  departmentName: '',
  recordingDate: '',
  materialStartWip: 0,
  materialCost: 0,
  materialEndWip: 0,
  materialCostSummary: 0,
  outsourcingStartWip: 0,
  outsourcingCost: 0,
  outsourcingEndWip: 0,
  outsourcingCostSummary: 0,
  laborStartWip: 0,
  laborCost: 0,
  laborEndWip: 0,
  laborCostSummary: 0,
  expensesStartWip: 0,
  expensesCost: 0,
  expensesEndWip: 0,
  expensesCostSummary: 0,
  totalStartWip: 0,
  totalCost: 0,
  totalEndWip: 0,
  totalCostSummary: 0,
  createdAt: '',
  updatedAt: '',
}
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
// 外注費の初期データ
export const initialOutsourcingFormData: OutsourcingData = {
  id: 0,
  departmentId: 0,
  departmentName: '',
  recordingDate: '',
  debitsAmount: 0,
  unpaidAmount: 0,
  summaryAmount: 0,
  createdAt: '',
  updatedAt: '',
}

export const useForecastStore = defineStore('forecast', () => {
  const { get, put } = useAuthenticatedFetch()
  const costs = ref<CostData>()
  const materials = ref<MaterialData>()
  const outsourcings = ref<OutsourcingData>()

  const fetchForecastCosts = async (query?: LocationQuery) => {
    if (!query) return

    const responseCost = await get<CostApiResponse>('/v1/cost-predictions', {
      params: query,
    })

    costs.value = {
      id: Number(responseCost.id),
      departmentId: Number(responseCost.department.id),
      departmentName: responseCost.department.name,
      recordingDate: responseCost.recording_date,
      materialStartWip: responseCost.material_start_wip,
      materialCost: responseCost.material_cost,
      materialEndWip: responseCost.material_end_wip,
      materialCostSummary: responseCost.material_cost_summary,
      outsourcingStartWip: responseCost.outsourcing_start_wip,
      outsourcingCost: responseCost.outsourcing_cost,
      outsourcingEndWip: responseCost.outsourcing_end_wip,
      outsourcingCostSummary: responseCost.outsourcing_cost_summary,
      laborStartWip: responseCost.labor_start_wip,
      laborCost: responseCost.labor_cost,
      laborEndWip: responseCost.labor_end_wip,
      laborCostSummary: responseCost.labor_cost_summary,
      expensesStartWip: responseCost.expenses_start_wip,
      expensesCost: responseCost.expenses_cost,
      expensesEndWip: responseCost.expenses_end_wip,
      expensesCostSummary: responseCost.expenses_cost_summary,
      totalStartWip: responseCost.total_start_wip,
      totalCost: responseCost.total_cost,
      totalEndWip: responseCost.total_end_wip,
      totalCostSummary: responseCost.total_cost_summary,
      createdAt: responseCost.created_at,
      updatedAt: responseCost.updated_at,
    }
  }

  const fetchForecastsMaterial = async (query?: LocationQuery) => {
    if (!query) return

    const responseMaterial = await get<MaterialApiResponse>(
      '/v1/material-predictions',
      { params: query }
    )

    materials.value = {
      id: Number(responseMaterial.id),
      departmentId: Number(responseMaterial.department.id),
      departmentName: responseMaterial.department.name,
      recordingDate: responseMaterial.recording_date,
      startAmount: responseMaterial.start_amount,
      debitsAmount: responseMaterial.debits_amount,
      stockAmount: responseMaterial.stock_amount,
      unpaidAmount: responseMaterial.unpaid_amount,
      endAmount: responseMaterial.end_amount,
      summaryAmount: responseMaterial.summary_amount,
      createdAt: responseMaterial.created_at,
      updatedAt: responseMaterial.updated_at,
    }
  }

  const fetchForecastsOutsourcing = async (query?: LocationQuery) => {
    if (!query) return

    const responseOutsourcing = await get<OutsourcingApiResponse>(
      '/v1/outsourcing-predictions',
      { params: query }
    )

    outsourcings.value = {
      id: Number(responseOutsourcing.id),
      departmentId: Number(responseOutsourcing.department.id),
      departmentName: responseOutsourcing.department.name,
      recordingDate: responseOutsourcing.recording_date,
      debitsAmount: responseOutsourcing.debits_amount,
      unpaidAmount: responseOutsourcing.unpaid_amount,
      summaryAmount: responseOutsourcing.summary_amount,
      createdAt: responseOutsourcing.created_at,
      updatedAt: responseOutsourcing.updated_at,
    }
  }

  const updateForecasts = async (costId: number, materialId: number) => {
    if (!costs.value) return
    if (!materials.value) return

    // 原価予測
    const costData: UpdateCostRequest = {
      labor_cost: costs.value.laborCost,
      labor_end_wip: costs.value.laborEndWip,
      expenses_cost: costs.value.expensesCost,
      expenses_end_wip: costs.value.expensesEndWip,
    }
    await put(`/v1/cost-predictions/${costId}`, costData)

    // 原材料
    const materialData: UpdateMaterialRequest = {
      stock_amount: materials.value.stockAmount,
      end_amount: materials.value.endAmount,
    }
    await put(`/v1/material-predictions/${materialId}`, materialData)
  }

  return {
    costs,
    materials,
    outsourcings,
    fetchForecastCosts,
    fetchForecastsMaterial,
    fetchForecastsOutsourcing,
    updateForecasts,
  }
})
