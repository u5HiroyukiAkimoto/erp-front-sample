import type { LocationQuery } from 'vue-router'
import type { InventoryData } from '~/stores/inventory-withdrawals/types'
import type {
  GetInventoriesParams,
  InventoryApiResponse,
} from '~/stores/inventory-withdrawals/types/api'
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
    const params = {
      ...query,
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

  const fetchInventoriesFromSearch = async (
    searchConditions: SearchConditions
  ) => {
    const fieldMapping: Record<
      keyof SearchConditions,
      keyof GetInventoriesParams
    > = {
      recordingStart: 'recording-start',
      recordingEnd: 'recording-end',
    }

    const params: GetInventoriesParams = {
      'recording-start': '',
      'recording-end': '',
    }

    Object.entries(searchConditions).forEach(([key, value]) => {
      if (value) {
        const apiKey = fieldMapping[key as keyof SearchConditions]
        if (apiKey) {
          // valueを日付ならYYYY-MM-DD形式に変換する
          if (key === 'recordingStart' || key === 'recordingEnd') {
            params[apiKey] = dayjs(value).format('YYYY-MM-DD')
          } else {
            params[apiKey] = value
          }
        }
      }
    })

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
    fetchInventoriesFromSearch,
  }
})
