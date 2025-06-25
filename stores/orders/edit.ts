import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'
import type {
  GetOrderResponseById,
  UpdateOrderRequestBody,
} from '~/stores/orders/types/api'

export const initialOrdersFormData: OrdersEditData = {
  id: null,
  code: '',
  department: '',
  name: '',
  site: {
    id: null,
    code: '',
  },
  project: {
    id: null,
    code: '',
    name: '',
  },
  isSbRelated: false,
  constructionStatus: '',
  managerName: '',
  createdAt: '',
  updatedAt: '',
}

export const useOrderEditStore = defineStore('orderEdit', () => {
  const runtimeConfig = useRuntimeConfig()
  const BASE_URL = runtimeConfig.public.config.baseURL
  const order = ref<OrdersEditData>({ ...initialOrdersFormData })

  const resetOrder = () => {
    order.value = { ...initialOrdersFormData }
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
      site: response.site
        ? {
            id: response.site.id,
            code: response.site.code,
          }
        : {
            id: 0,
            code: '',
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

  const convertOrderSaveParams = (): UpdateOrderRequestBody => {
    return {
      code: order.value?.code || '',
      name: order.value?.name || '',
      site_id: order.value?.site.id || 0,
      project_id: order.value?.project.id || 0,
      is_sb_related: order.value?.isSbRelated || false,
    }
  }

  const postOrder = async () => {
    const body = convertOrderSaveParams()
    await $fetch<{}>('/v1/orders', {
      method: 'POST',
      baseURL: BASE_URL,
      body,
    })
  }

  const putOrder = async (orderId: number) => {
    const body = convertOrderSaveParams()
    await $fetch<{}>(`/v1/orders/${orderId}`, {
      method: 'PUT',
      baseURL: BASE_URL,
      body,
    })
  }

  return {
    order,
    resetOrder,
    getOrderById,
    postOrder,
    putOrder,
  }
})
