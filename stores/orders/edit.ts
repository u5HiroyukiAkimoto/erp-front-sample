import type { OrderData as OrdersEditData } from '@/components/containers/orders/edit/types'
import dayjs from 'dayjs'
import type {
  GetOrderResponseById,
  UpdateOrderRequestBody,
} from '~/stores/orders/types/api'

export const initialOrdersFormData: OrdersEditData = {
  id: null,
  code: '',
  name: '',
  siteId: '',
  projectId: null,
  projectCode: '',
  projectName: '',
  isSbRelated: false,
  constructionStatusId: 1,
  employeeId: null,
  managerName: '',
  createdAt: '',
  updatedAt: '',
  acceptancePlannedMonth: '',
  isInventory: false,
}

export const useOrderEditStore = defineStore('orderEdit', () => {
  const { get, post, put } = useAuthenticatedFetch()
  const order = ref<OrdersEditData>({ ...initialOrdersFormData })

  const resetOrder = () => {
    order.value = { ...initialOrdersFormData }
  }

  const getOrderById = async (orderId: number) => {
    const response = await get<GetOrderResponseById>(`/v1/orders/${orderId}`)
    order.value = {
      id: response.id,
      code: response.code,
      name: response.name,
      siteId: response.site_id,
      projectId: response.project ? response.project.id : null,
      projectCode: response.project ? response.project.code : '',
      projectName: response.project ? response.project.name : '',
      isSbRelated: response.is_sb_related,
      constructionStatusId: response.order_status_id,
      // MEMO: managerNameはUI用に担当者名を定義更新するデータとしては使わない
      managerName: `${response.employee.last_name} ${response.employee.first_name}`,
      employeeId: response.employee.id,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
      acceptancePlannedMonth: response.expected_acceptance_date
        ? dayjs(response.expected_acceptance_date).format('YYYY/MM')
        : '',
      isInventory: response.isInventory,
    }
  }

  const convertOrderSaveParams = (): UpdateOrderRequestBody => {
    return {
      code: order.value?.code || '',
      name: order.value?.name || '',
      site_id: order.value?.siteId || '',
      project_id: order.value?.projectId || 0,
      employee_id: order.value?.employeeId || 0,
      order_status_id: order.value?.constructionStatusId || 1,
      is_sb_related: order.value?.isSbRelated || false,
      expected_acceptance_date: order.value?.acceptancePlannedMonth
        ? dayjs(order.value.acceptancePlannedMonth, 'YYYY/MM')
            .endOf('month')
            .format('YYYY-MM-DD')
        : null,
      isInventory: order.value?.isInventory || false,
    }
  }

  const postOrder = async () => {
    const body = convertOrderSaveParams()
    await post<{}>('/v1/orders', body)
  }

  const putOrder = async (orderId: number) => {
    const body = convertOrderSaveParams()
    await put<{}>(`/v1/orders/${orderId}`, body)
  }

  return {
    order,
    resetOrder,
    getOrderById,
    postOrder,
    putOrder,
  }
})
