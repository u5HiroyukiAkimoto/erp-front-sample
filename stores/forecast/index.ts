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

export const useForecastStore = defineStore('inventory', () => {
  const { get } = useAuthenticatedFetch()
  const costs = ref<CostData[]>([])
  const materials = ref<MaterialData[]>([])
  const outsourcings = ref<OutsourcingData[]>([])

  const fetchForecasts = async (query?: LocationQuery) => {
    // クエリパラメータが空の場合、スキップ
    if (!query) return

    const responseCost = await get<CostApiResponse[]>('/v1/cost-predictions', {
      params: query,
    })

    const responseMaterial = await get<MaterialApiResponse[]>(
      '/v1/material-predictions',
      {
        params: query,
      }
    )

    const responseOutsourcing = await get<OutsourcingApiResponse[]>(
      '/v1/outsourcing-predictions',
      {
        params: query,
      }
    )

    costs.value = responseCost.map((cost) => ({
      id: Number(cost.id),
      departmentId: Number(cost.department_id),
      recordingDate: cost.recording_date,
      materialStartWip: Number(cost.material_start_wip),
      materialCost: Number(cost.material_cost),
      materialEndWip: Number(cost.material_end_wip),
      materialCostSummary: Number(cost.material_cost_summary),
      outsourcingStartWip: Number(cost.outsourcing_start_wip),
      outsourcingCost: Number(cost.outsourcing_cost),
      outsourcingEndWip: Number(cost.outsourcing_end_wip),
      outsourcingCostSummary: Number(cost.outsourcing_cost_summary),
      laborStartWip: Number(cost.labor_start_wip),
      laborCost: Number(cost.labor_cost),
      laborEndWip: Number(cost.labor_end_wip),
      laborCostSummary: Number(cost.labor_cost_summary),
      expensesStartWip: Number(cost.expenses_start_wip),
      expensesCost: Number(cost.expenses_cost),
      expensesEndWip: Number(cost.expenses_end_wip),
      expensesCostSummary: Number(cost.expenses_cost_summary),
      totalStartWip: Number(cost.total_start_wip),
      totalCost: Number(cost.total_cost),
      totalEndWip: Number(cost.total_end_wip),
      totalCostSummary: Number(cost.total_cost_summary),
      createdAt: cost.created_at,
      updatedAt: cost.updated_at,
    }))

    materials.value = responseMaterial.map((material) => ({
      id: Number(material.id),
      departmentId: Number(material.department_id),
      recordingDate: material.recording_date,
      startAmount: Number(material.start_amount),
      debitsAmount: Number(material.debits_amount),
      stockAmount: Number(material.stock_amount),
      unpaidAmount: Number(material.unpaid_amount),
      endAmount: Number(material.end_amount),
      summaryAmount: Number(material.summary_amount),
      createdAt: material.created_at,
      updatedAt: material.updated_at,
    }))

    outsourcings.value = responseOutsourcing.map((outsourcing) => ({
      id: Number(outsourcing.id),
      departmentId: Number(outsourcing.department_id),
      recordingDate: outsourcing.recording_date,
      debitsAmount: Number(outsourcing.debits_amount),
      unpaidAmount: Number(outsourcing.unpaid_amount),
      summaryAmount: Number(outsourcing.summary_amount),
      createdAt: outsourcing.created_at,
      updatedAt: outsourcing.updated_at,
    }))
  }

  return {
    costs,
    materials,
    outsourcings,
    fetchForecasts,
  }
})
