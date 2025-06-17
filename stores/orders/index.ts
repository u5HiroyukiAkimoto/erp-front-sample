import { defineStore } from 'pinia'
import type { LocationQuery } from 'vue-router'
import type { OrderData } from '@/components/containers/orders/types'
import type { OrderApiResponse } from '~/stores/orders/types/api'

export const useOrderStore = defineStore('order', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const orders = ref<OrderData[]>([])

  const fetchOrders = async (departmentId: number, query?: LocationQuery) => {
    const params = {
      ...query,
      department_id: departmentId,
    }

    try {
      const response = await $fetch<OrderApiResponse[]>('/orders', {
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
    } catch (e) {
      return Promise.reject(e)
    }
  }

  return {
    orders,
    fetchOrders,
  }
})
