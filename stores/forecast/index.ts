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
  UpdateCostRequest,
  UpdateMaterialRequest,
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
  const costs = ref<CostData>({ ...initialCostFormData })
  const materials = ref<MaterialData>({ ...initialMaterialFormData })
  const outsourcings = ref<OutsourcingData>({ ...initialOutsourcingFormData })

  const fetchForecastsCost = async (query?: LocationQuery) => {
    if (!query) return

    const responseCost = await get<CostApiResponse[]>('/v1/cost-predictions', {
      params: query,
    })

    costs.value = {
      id: Number(responseCost[0].id),
      departmentId: Number(responseCost[0].department.id),
      departmentName: responseCost[0].department.name,
      recordingDate: responseCost[0].recording_date,
      materialStartWip: responseCost[0].material_start_wip,
      materialCost: responseCost[0].material_cost,
      materialEndWip: responseCost[0].material_end_wip,
      materialCostSummary: responseCost[0].material_cost_summary,
      outsourcingStartWip: responseCost[0].outsourcing_start_wip,
      outsourcingCost: responseCost[0].outsourcing_cost,
      outsourcingEndWip: responseCost[0].outsourcing_end_wip,
      outsourcingCostSummary: responseCost[0].outsourcing_cost_summary,
      laborStartWip: responseCost[0].labor_start_wip,
      laborCost: responseCost[0].labor_cost,
      laborEndWip: responseCost[0].labor_end_wip,
      laborCostSummary: responseCost[0].labor_cost_summary,
      expensesStartWip: responseCost[0].expenses_start_wip,
      expensesCost: responseCost[0].expenses_cost,
      expensesEndWip: responseCost[0].expenses_end_wip,
      expensesCostSummary: responseCost[0].expenses_cost_summary,
      totalStartWip: responseCost[0].total_start_wip,
      totalCost: responseCost[0].total_cost,
      totalEndWip: responseCost[0].total_end_wip,
      totalCostSummary: responseCost[0].total_cost_summary,
      createdAt: responseCost[0].created_at,
      updatedAt: responseCost[0].updated_at,
    }
  }

  const fetchForecastsMaterial = async (query?: LocationQuery) => {
    if (!query) return

    const responseMaterial = await get<MaterialApiResponse[]>(
      '/v1/material-predictions',
      { params: query }
    )

    materials.value = {
      id: Number(responseMaterial[0].id),
      departmentId: Number(responseMaterial[0].department.id),
      departmentName: responseMaterial[0].department.name,
      recordingDate: responseMaterial[0].recording_date,
      startAmount: responseMaterial[0].start_amount,
      debitsAmount: responseMaterial[0].debits_amount,
      stockAmount: responseMaterial[0].stock_amount,
      unpaidAmount: responseMaterial[0].unpaid_amount,
      endAmount: responseMaterial[0].end_amount,
      summaryAmount: responseMaterial[0].summary_amount,
      createdAt: responseMaterial[0].created_at,
      updatedAt: responseMaterial[0].updated_at,
    }
  }

  const fetchForecastsOutsourcing = async (query?: LocationQuery) => {
    if (!query) return

    const responseOutsourcing = await get<OutsourcingApiResponse[]>(
      '/v1/outsourcing-predictions',
      { params: query }
    )

    outsourcings.value = {
      id: Number(responseOutsourcing[0].id),
      departmentId: Number(responseOutsourcing[0].department.id),
      departmentName: responseOutsourcing[0].department.name,
      recordingDate: responseOutsourcing[0].recording_date,
      debitsAmount: responseOutsourcing[0].debits_amount,
      unpaidAmount: responseOutsourcing[0].unpaid_amount,
      summaryAmount: responseOutsourcing[0].summary_amount,
      createdAt: responseOutsourcing[0].created_at,
      updatedAt: responseOutsourcing[0].updated_at,
    }
  }

  const updateForecastsCost = async (costId: number) => {
    if (!costs.value) return

    // 原価予測
    const costData: UpdateCostRequest = {
      labor_cost: costs.value.laborCost,
      labor_end_wip: costs.value.laborEndWip,
      expenses_cost: costs.value.expensesCost,
      expenses_end_wip: costs.value.expensesEndWip,
    }
    await put(`/v1/cost-predictions/${costId}`, costData)
  }

  const updateForecastsMaterial = async (materialId: number) => {
    if (!materials.value) return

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
    fetchForecastsCost,
    fetchForecastsMaterial,
    fetchForecastsOutsourcing,
    updateForecastsCost,
    updateForecastsMaterial,
  }
})
