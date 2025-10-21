import type { LocationQuery } from 'vue-router'
import type { OrderData } from '@/components/containers/orders/types'
import type {
  GetOrderResponseById,
  GetOrdersParams,
  OrderApiResponse,
} from '@/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

export const useOrderMergeStore = defineStore('orderMerge', () => {
  const { get } = useAuthenticatedFetch()
  const orders = ref<OrderData[]>([])
  const targetOrder = ref<{ id: number; code: string; name: string } | null>(
    null
  )
  const sourceOrder = ref<{ id: number; code: string; name: string } | null>(
    null
  )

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
      projectName: order.project_name,
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  const fetchOrder = async (targetOrderId: number | string) => {
    const response = await get<GetOrderResponseById>(
      `/v1/orders/${targetOrderId}`
    )
    return response
  }

  const fetchTargetOrder = async (targetOrderId: number | string) => {
    const response = await fetchOrder(targetOrderId)
    targetOrder.value = {
      id: response.id,
      code: response.code,
      name: response.name,
    }
  }

  const fetchSourceOrder = async (sourceOrderId: number | string) => {
    const response = await fetchOrder(sourceOrderId)
    sourceOrder.value = {
      id: response.id,
      code: response.code,
      name: response.name,
    }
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
      projectName: order.project_name,
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  const initOrder = () => {
    orders.value = []
    targetOrder.value = null
    sourceOrder.value = null
  }

  return {
    orders,
    targetOrder,
    sourceOrder,
    fetchOrders,
    fetchSourceOrder,
    fetchTargetOrder,
    fetchOrdersFromSearch,
    initOrder,
  }
})
