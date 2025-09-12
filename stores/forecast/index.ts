import type { LocationQuery } from 'vue-router'
import type { CostData, OutsourcingData } from '@/stores/forecast/types'
import type {
  CostApiResponse,
  OutsourcingApiResponse,
  UpdateCostRequest,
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
  const outsourcings = ref<OutsourcingData>({ ...initialOutsourcingFormData })

  const fetchForecastsCost = async (query?: LocationQuery) => {
    if (!query || Object.keys(query).length === 0) {
      return
    }

    const responseCost = await get<CostApiResponse[]>('/v1/cost-predictions', {
      params: query,
    })

    if (!responseCost.length) {
      throw new Error('原価予測データが存在しません')
    }

    const cost = responseCost[0]

    costs.value = {
      id: Number(cost.id),
      departmentId: Number(cost.department.id),
      departmentName: cost.department.name,
      recordingDate: cost.recording_date,
      materialStartWip: cost.material_start_wip,
      materialCost: cost.material_cost,
      materialEndWip: cost.material_end_wip,
      materialCostSummary: cost.material_cost_summary,
      outsourcingStartWip: cost.outsourcing_start_wip,
      outsourcingCost: cost.outsourcing_cost,
      outsourcingEndWip: cost.outsourcing_end_wip,
      outsourcingCostSummary: cost.outsourcing_cost_summary,
      laborStartWip: cost.labor_start_wip,
      laborCost: cost.labor_cost,
      laborEndWip: cost.labor_end_wip,
      laborCostSummary: cost.labor_cost_summary,
      expensesStartWip: cost.expenses_start_wip,
      expensesCost: cost.expenses_cost,
      expensesEndWip: cost.expenses_end_wip,
      expensesCostSummary: cost.expenses_cost_summary,
      totalStartWip: cost.total_start_wip,
      totalCost: cost.total_cost,
      totalEndWip: cost.total_end_wip,
      totalCostSummary: cost.total_cost_summary,
      createdAt: cost.created_at,
      updatedAt: cost.updated_at,
    }
  }

  const validationCosts = computed(() => {
    const c = costs.value
    return (
      Number(c.laborCost) === 0 ||
      Number(c.expensesCost) === 0 ||
      Number(c.laborEndWip) === 0 ||
      Number(c.expensesEndWip) === 0
    )
  })

  const fetchForecastsOutsourcing = async (query?: LocationQuery) => {
    if (!query || Object.keys(query).length === 0) {
      return
    }

    const responseOutsourcing = await get<OutsourcingApiResponse[]>(
      '/v1/outsourcing-predictions',
      { params: query }
    )

    if (!responseOutsourcing.length) {
      throw new Error('原価予測データが存在しません')
    }

    const outsourcing = responseOutsourcing[0]

    outsourcings.value = {
      id: Number(outsourcing.id),
      departmentId: Number(outsourcing.department.id),
      departmentName: outsourcing.department.name,
      recordingDate: outsourcing.recording_date,
      debitsAmount: outsourcing.debits_amount,
      unpaidAmount: outsourcing.unpaid_amount,
      summaryAmount: outsourcing.summary_amount,
      createdAt: outsourcing.created_at,
      updatedAt: outsourcing.updated_at,
    }
  }

  const updateForecastsCost = async (costId: number) => {
    if (costId <= 0) return

    // 原価予測
    const costData: UpdateCostRequest = {
      labor_cost: costs.value.laborCost,
      labor_end_wip: costs.value.laborEndWip,
      expenses_cost: costs.value.expensesCost,
      expenses_end_wip: costs.value.expensesEndWip,
    }
    await put(`/v1/cost-predictions/${costId}`, costData)
  }

  return {
    costs,
    outsourcings,
    validationCosts,
    fetchForecastsCost,
    fetchForecastsOutsourcing,
    updateForecastsCost,
  }
})
