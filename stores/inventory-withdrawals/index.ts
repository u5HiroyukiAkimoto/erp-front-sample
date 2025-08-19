import type { LocationQuery } from 'vue-router'
import type { InventoryData } from '~/stores/inventory-withdrawals/types'
import type { InventoryApiResponse } from '~/stores/inventory-withdrawals/types/api'
import type { SearchConditions } from '~/components/containers/inventory-withdrawals/types/search'
import dayjs from 'dayjs'

export const getInitialInventoriesSearchData = (): SearchConditions => {
  const today = dayjs()
  const startDate = today.subtract(1, 'month').startOf('month')
  const endDate = today.subtract(1, 'month').endOf('month')
  const formatDate = (date: dayjs.Dayjs): string => date.format('YYYY-MM-DD')

  return {
    recordingStart: formatDate(startDate),
    recordingEnd: formatDate(endDate),
  }
}

export const useInventoryStore = defineStore('inventory', () => {
  const { get } = useAuthenticatedFetch()
  const inventories = ref<InventoryData[]>([])

  const fetchInventories = async (query?: LocationQuery) => {
    const today = dayjs()
    const currentMonthStart = today.startOf('month').format('YYYY-MM-DD')
    const currentMonthEnd = today.endOf('month').format('YYYY-MM-DD')

    const params = {
      ...query,
    }

    // クエリパラメータが空の場合、当月の開始日・終了日を設定
    if (!params['recording-start']) {
      params['recording-start'] = currentMonthStart
    }
    if (!params['recording-end']) {
      params['recording-end'] = currentMonthEnd
    }

    const response = await get<InventoryApiResponse[]>(
      '/v1/inventory-withdrawals',
      {
        params,
      }
    )

    inventories.value = response.map((inventory) => ({
      id: Number(inventory.id),
      orderId: inventory.order.id,
      orderCode: inventory.order.code,
      orderName: inventory.order.name,
      siteId: inventory.order.site_id,
      employeeId: inventory.order.employee_id,
      isSbRelated: inventory.order.is_sb_related,
      orderStatusId: inventory.order.order_status_id,
      projectId: inventory.order.project.id,
      projectName: inventory.order.project.name,
      projectCode: inventory.order.project.code,
      departmentId: inventory.order.project.department.id,
      departmentName: inventory.order.project.department.name,
      departmentCode: inventory.order.project.department.code,
      departmentAbbreviation: inventory.order.project.department.abbreviation,
      amountPreTax: inventory.amount_pre_tax,
      recordingDate: inventory.recording_date,
      lastName: inventory.last_name,
      firstName: inventory.first_name,
      categoryId: inventory.category_id,
      remarks: inventory.remarks,
      createdAt: inventory.created_at,
      updatedAt: inventory.updated_at,
    }))
  }

  return {
    inventories,
    fetchInventories,
  }
})
