import type { ForecastData } from '@/stores/forecast/types'
import type {
  ForecastApiResponse,
  CreateForecastRequest,
  UpdateForecastRequest,
} from '@/stores/forecast/types/api'

// 連絡表の初期データ
export const initialForecastFormData: ForecastData = {
  beginningWip: {
    material: 0,
    outsourcing: 0,
    labor: 0,
    expense: 0,
    total: 0,
  },
  monthlyIncurred: {
    material: 0,
    outsourcing: 0,
    labor: 0,
    expense: 0,
    total: 0,
  },
  endingWip: {
    material: 0,
    outsourcing: 0,
    labor: 0,
    expense: 0,
    total: 0,
  },
  monthlyCost: {
    material: 0,
    outsourcing: 0,
    labor: 0,
    expense: 0,
    total: 0,
  },
  outsourcing: {
    paidThisMonth: 0,
    unpaid: 0,
    incurredThisMonth: 0,
  },
  material: {
    beginningInventory: 0,
    purchased: 0,
    purchasedForInventory: 0,
    unpaidOutsourcing: 0,
    endingInventory: 0,
    incurredOutsourcingThisMonth: 0,
  },
}
export const useForecastEditStore = defineStore('forecastEdit', () => {
  const { get, post, put } = useAuthenticatedFetch()
  const forecast = ref<ForecastData>({ ...initialForecastFormData })

  // 原価予測詳細取得（編集用）
  const getForecastById = async (id: number) => {
    const response = await get<ForecastApiResponse>(`/v1/forecasts/${id}`)

    forecast.value = {
      // id: Number(response.id),
      beginningWip: {
        material: response.beginning_wip.material,
        outsourcing: response.beginning_wip.outsourcing,
        labor: response.beginning_wip.labor,
        expense: response.beginning_wip.expense,
        total: response.beginning_wip.total,
      },
      monthlyIncurred: {
        material: response.monthly_incurred.material,
        outsourcing: response.monthly_incurred.outsourcing,
        labor: response.monthly_incurred.labor,
        expense: response.monthly_incurred.expense,
        total: response.monthly_incurred.total,
      },
      endingWip: {
        material: response.ending_wip.material,
        outsourcing: response.ending_wip.outsourcing,
        labor: response.ending_wip.labor,
        expense: response.ending_wip.expense,
        total: response.ending_wip.total,
      },
      monthlyCost: {
        material: response.monthly_cost.material,
        outsourcing: response.monthly_cost.outsourcing,
        labor: response.monthly_cost.labor,
        expense: response.monthly_cost.expense,
        total: response.monthly_cost.total,
      },
      outsourcing: {
        paidThisMonth: response.outsourcing.paidThis_month,
        unpaid: response.outsourcing.unpaid,
        incurredThisMonth: response.outsourcing.incurredThis_month,
      },
      material: {
        beginningInventory: response.material.beginning_inventory,
        purchased: response.material.purchased,
        purchasedForInventory: response.material.purchasedFor_inventory,
        unpaidOutsourcing: response.material.unpaid_outsourcing,
        endingInventory: response.material.ending_inventory,
        incurredOutsourcingThisMonth:
          response.material.incurred_outsourcing_this_month,
      },
      // createdAt: response.created_at,
      // updatedAt: response.updated_at,
    }
  }

  // 原価予測作成
  const createForecast = async () => {
    const forecastData: CreateForecastRequest = {
      beginning_wip: forecast.value.beginningWip,
      monthly_incurred: forecast.value.monthlyIncurred,
      ending_wip: forecast.value.endingWip,
      monthly_cost: forecast.value.monthlyCost,
      outsourcing: {
        paidThis_month: forecast.value.outsourcing.paidThisMonth,
        unpaid: forecast.value.outsourcing.unpaid,
        incurredThis_month: forecast.value.outsourcing.incurredThisMonth,
      },
      material: {
        beginning_inventory: forecast.value.material.beginningInventory,
        purchased: forecast.value.material.purchased,
        purchasedFor_inventory: forecast.value.material.purchasedForInventory,
        unpaid_outsourcing: forecast.value.material.unpaidOutsourcing,
        ending_inventory: forecast.value.material.endingInventory,
        incurred_outsourcing_this_month:
          forecast.value.material.incurredOutsourcingThisMonth,
      },
    }
    await post('/v1/forecasts', forecastData)
  }

  // 原価予測更新
  const updateForecast = async (id: number) => {
    const forecastData: UpdateForecastRequest = {
      beginning_wip: forecast.value.beginningWip,
      monthly_incurred: forecast.value.monthlyIncurred,
      ending_wip: forecast.value.endingWip,
      monthly_cost: forecast.value.monthlyCost,
      outsourcing: {
        paidThis_month: forecast.value.outsourcing.paidThisMonth,
        unpaid: forecast.value.outsourcing.unpaid,
        incurredThis_month: forecast.value.outsourcing.incurredThisMonth,
      },
      material: {
        beginning_inventory: forecast.value.material.beginningInventory,
        purchased: forecast.value.material.purchased,
        purchasedFor_inventory: forecast.value.material.purchasedForInventory,
        unpaid_outsourcing: forecast.value.material.unpaidOutsourcing,
        ending_inventory: forecast.value.material.endingInventory,
        incurred_outsourcing_this_month:
          forecast.value.material.incurredOutsourcingThisMonth,
      },
    }
    await put(`/v1/forecasts/${id}`, forecastData)
  }

  return {
    // State
    forecast,

    // Actions
    getForecastById,
    createForecast,
    updateForecast,
  }
})
