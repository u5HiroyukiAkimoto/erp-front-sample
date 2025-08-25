// import type {
//   IntegrationCosts,
//   OutsourcingCosts,
//   Materials,
// } from '@/stores/forecast/types'
// import type {
//   IntegrationCostsResponse,
//   OutsourcingCostsResponse,
//   MaterialsResponse,
// } from '@/stores/forecast/types/api'

export const useForecastStore = defineStore('forecast', () => {
  //   const { get } = useAuthenticatedFetch()
  //   const forecasts = ref<ForecastData[]>([])

  const fetchForecast = async () => {
    // const response = await get<IndustryApiResponse[]>('/v1/forecast')
    // forecasts.value = response.map((industry) => ({
    // }))
  }

  return {
    // industries,
    fetchForecast,
  }
})
