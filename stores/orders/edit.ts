import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'
import type { GetOrderResponseById } from '~/stores/orders/types/api'

export const useOrderEditStore = defineStore('orderEdit', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const order = ref<OrdersEditData>()

  const resetOrder = () => {
    order.value = undefined
  }

  const getOrderById = async (orderId: number) => {
    const response = await $fetch<GetOrderResponseById>(
      `/v1/orders/${orderId}`,
      {
        method: 'GET',
        baseURL: BASE_URL,
      }
    )
    order.value = {
      id: response.id,
      code: response.code,
      department: '', // FIXME: APIの修正待ち
      name: response.name,
      site: {
        id: response.site.id,
        code: response.site.code,
      },
      project: {
        id: response.project.id,
        code: response.project.code,
        name: response.project.name,
      },
      isSbRelated: response.is_sb_related,
      constructionStatus: '', // FIXME: APIの修正待ち
      managerName: '', // FIXME: APIの修正待ち
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  const postOrder = async () => {
    const response = await $fetch<{}>('/v1/orders', {
      method: 'POST',
      baseURL: BASE_URL,
      body: order.value,
    })
    return response
  }

  return {
    order,
    resetOrder,
    getOrderById,
    postOrder,
  }
})
