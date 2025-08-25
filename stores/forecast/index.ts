import type { ForecastData } from '@/stores/forecast/types'
import type { ForecastApiResponse } from '@/stores/forecast/types/api'

export const useForecastStore = defineStore('forecast', () => {
  const { get } = useAuthenticatedFetch()
  const forecasts = ref<ForecastData[]>([])

  const fetchForecast = async () => {
    const response = await get<ForecastApiResponse[]>('/v1/forecast')

    forecasts.value = response.map((forecasts) => ({
      beginningWip: {
        material: forecasts.beginning_wip.material,
        outsourcing: forecasts.beginning_wip.outsourcing,
        labor: forecasts.beginning_wip.labor,
        expense: forecasts.beginning_wip.expense,
        total: forecasts.beginning_wip.total,
      },
      monthlyIncurred: {
        material: forecasts.monthly_incurred.material,
        outsourcing: forecasts.monthly_incurred.outsourcing,
        labor: forecasts.monthly_incurred.labor,
        expense: forecasts.monthly_incurred.expense,
        total: forecasts.monthly_incurred.total,
      },
      endingWip: {
        material: forecasts.ending_wip.material,
        outsourcing: forecasts.ending_wip.outsourcing,
        labor: forecasts.ending_wip.labor,
        expense: forecasts.ending_wip.expense,
        total: forecasts.ending_wip.total,
      },
      monthlyCost: {
        material: forecasts.monthly_cost.material,
        outsourcing: forecasts.monthly_cost.outsourcing,
        labor: forecasts.monthly_cost.labor,
        expense: forecasts.monthly_cost.expense,
        total: forecasts.monthly_cost.total,
      },
      outsourcing: {
        paidThisMonth: forecasts.outsourcing.paidThis_month,
        unpaid: forecasts.outsourcing.unpaid,
        incurredThisMonth: forecasts.outsourcing.incurredThis_month,
      },
      material: {
        beginningInventory: forecasts.material.beginning_inventory,
        purchased: forecasts.material.purchased,
        purchasedForInventory: forecasts.material.purchasedFor_inventory,
        unpaidOutsourcing: forecasts.material.unpaid_outsourcing,
        endingInventory: forecasts.material.ending_inventory,
        incurredOutsourcingThisMonth:
          forecasts.material.incurred_outsourcing_this_month,
      },
    }))
  }

  return {
    forecasts,
    fetchForecast,
  }
})
