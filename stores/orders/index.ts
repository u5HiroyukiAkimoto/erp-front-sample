import type { LocationQuery } from 'vue-router'
import type { OrderData } from '@/components/containers/orders/types'
import type {
  GetOrdersParams,
  OrderApiResponse,
} from '@/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

export const useOrderStore = defineStore('order', () => {
  const { get } = useAuthenticatedFetch()
  const orders = ref<OrderData[]>([])

  const fetchOrders = async (query?: LocationQuery) => {
    const params = {
      ...query,
    }

    const response = await get<OrderApiResponse[]>('/v1/orders', {
      params,
    })

    orders.value = response.map((order) => ({
      id: order.id,
      code: order.code,
      name: order.name,
      siteId: order.site_id,
      orderStatusId: order.order_status_id,
      projectName: order.project_name,
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  const fetchOrdersFromSearch = async (searchConditions: SearchOrders) => {
    // 検索条件をAPIパラメータに変換
    const fieldMapping: Record<keyof SearchOrders, keyof GetOrdersParams> = {
      code: 'code',
      name: 'name',
      siteId: 'site-id',
      projectName: 'project-name',
      departmentId: 'department-id',
      managerName: 'manager-name',
      constructionStatus: 'construction-status',
    }

    const params: GetOrdersParams = {}
    Object.entries(searchConditions).forEach(([key, value]) => {
      if (value) {
        const apiKey = fieldMapping[key as keyof SearchOrders]
        if (apiKey) {
          params[apiKey] = value
        }
      }
    })

    const response = await get<OrderApiResponse[]>('/v1/orders', {
      params,
    })

    orders.value = response.map((order) => ({
      id: order.id,
      code: order.code,
      name: order.name,
      siteId: order.site_id,
      orderStatusId: order.order_status_id,
      projectName: order.project_name,
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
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
