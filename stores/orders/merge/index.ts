import type { LocationQuery } from 'vue-router'
import type { OrderData } from '@/components/containers/orders/types'
import type {
  GetOrderResponseById,
  GetOrdersParams,
  OrderApiResponse,
} from '@/stores/orders/types/api'
import type { SearchOrders } from '@/components/containers/orders/types/search'

export const useOrderMergeStore = defineStore('orderMerge', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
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
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  const fetchOrder = async (targetOrderId: number | string) => {
    const response = await $fetch<GetOrderResponseById>(
      `/v1/orders/${targetOrderId}`,
      {
        method: 'GET',
        baseURL: BASE_URL,
      }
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
      siteCode: 'site-code',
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
      supplierName: order.supplier_name,
      creditsCount: order.credits_count,
      debitsCount: order.debits_count,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }))
  }

  return {
    orders,
    targetOrder,
    sourceOrder,
    fetchOrders,
    fetchSourceOrder,
    fetchTargetOrder,
    fetchOrdersFromSearch,
  }
})
