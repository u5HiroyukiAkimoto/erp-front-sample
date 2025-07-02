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
  siteId: null,
  siteCode: '',
  projectId: null,
  projectCode: '',
  projectName: '',
  isSbRelated: false,
  constructionStatusId: 0,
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
      siteId: response.site ? response.site.id : null,
      siteCode: response.site ? response.site.code : '',
      projectId: response.project ? response.project.id : null,
      projectCode: response.project ? response.project.code : '',
      projectName: response.project ? response.project.name : '',
      isSbRelated: response.is_sb_related,
      constructionStatusId: response.order_status_id,
      managerName: `${response.employee.last_name} ${response.employee.first_name}`,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  const convertOrderSaveParams = (): UpdateOrderRequestBody => {
    return {
      code: order.value?.code || '',
      name: order.value?.name || '',
      site_id: order.value?.siteId || 0,
      project_id: order.value?.projectId || 0,
      order_status_id: order.value?.constructionStatusId || 0,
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
