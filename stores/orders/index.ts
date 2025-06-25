import type { LocationQuery } from 'vue-router'
import type { OrderData } from '@/components/containers/orders/types'
import type {
  GetOrdersParams,
  OrderApiResponse,
} from '@/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

export const useOrderStore = defineStore('order', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const orders = ref<OrderData[]>([])

  const fetchOrders = async (departmentId: number, query?: LocationQuery) => {
    const params = {
      ...query,
      department_id: departmentId,
    }

    const response = await $fetch<OrderApiResponse[]>('/v1/orders', {
      method: 'GET',
      baseURL: BASE_URL,
      params,
    })

    orders.value = response.map((order) => ({
      id: order.id,
      code: order.code,
      name: order.name,
      siteCode: order.site_code,
      projectName: order.project_name,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  const fetchOrdersFromSearch = async (searchConditions: SearchOrders) => {
    const params: GetOrdersParams = {}

    // 検索条件をAPIパラメータに変換
    if (searchConditions.code) params.code = searchConditions.code
    if (searchConditions.name) params.name = searchConditions.name
    if (searchConditions.siteCode) params.site_code = searchConditions.siteCode
    if (searchConditions.projectName)
      params.project_name = searchConditions.projectName
    if (searchConditions.departmentId)
      params.department_id = searchConditions.departmentId
    if (searchConditions.managerName)
      params.manager_name = searchConditions.managerName
    if (searchConditions.constructionStatus)
      params.construction_status = searchConditions.constructionStatus

    const response = await $fetch<OrderApiResponse[]>('/v1/orders', {
      method: 'GET',
      baseURL: BASE_URL,
      params,
    })

    orders.value = response.map((order) => ({
      id: order.id,
      code: order.code,
      name: order.name,
      siteCode: order.site_code,
      projectName: order.project_name,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  return {
    orders,
    fetchOrders,
    fetchOrdersFromSearch,
  }
})
