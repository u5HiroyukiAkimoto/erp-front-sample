import type { LocationQuery } from 'vue-router'
import type { StockData } from '@/stores/stock-imports/types'
import type {
  GetStocksParams,
  StockApiResponse,
} from '@/stores/stock-imports/types/api'
import type { SearchConditions } from '@/components/containers/stock-imports/types/search'
import dayjs from 'dayjs'

export const getInitialStocksSearchData = (): SearchConditions => {
  const today = dayjs()
  const startDate = today.subtract(1, 'month').startOf('month')
  const endDate = today.subtract(1, 'month').endOf('month')
  const formatDate = (date: dayjs.Dayjs): string => date.format('YYYY-MM-DD')

  return {
    recordingStart: formatDate(startDate),
    recordingEnd: formatDate(endDate),
  }
}

export const useStockStore = defineStore('stock', () => {
  const { get } = useAuthenticatedFetch()
  const stocks = ref<StockData[]>([])

  const fetchStocks = async (query?: LocationQuery) => {
    const params = {
      ...query,
    }

    const response = await get<StockApiResponse[]>(
      '/v1/inventory-withdrawals',
      {
        params,
      }
    )

    stocks.value = response.map((stock) => ({
      id: Number(stock.id),
      orderId: stock.order.id,
      orderCode: stock.order.code,
      orderName: stock.order.name,
      siteId: stock.order.site_id,
      employeeId: stock.order.employee_id,
      isSbRelated: stock.order.is_sb_related,
      orderStatusId: stock.order.order_status_id,
      projectId: stock.order.project.id,
      projectName: stock.order.project.name,
      projectCode: stock.order.project.code,
      departmentId: stock.order.project.department.id,
      departmentName: stock.order.project.department.name,
      departmentCode: stock.order.project.department.code,
      amountPreTax: stock.amount_pre_tax,
      recordingDate: stock.recording_date,
      category: stock.category,
      remarks: stock.remarks,
      createdAt: stock.created_at,
      updatedAt: stock.updated_at,
    }))
  }

  const fetchStocksFromSearch = async (searchConditions: SearchConditions) => {
    const fieldMapping: Record<keyof SearchConditions, keyof GetStocksParams> =
      {
        recordingStart: 'recording-start',
        recordingEnd: 'recording-end',
      }

    const params: GetStocksParams = {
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

    const response = await get<StockApiResponse[]>(
      '/v1/inventory-withdrawals',
      {
        params,
      }
    )

    stocks.value = response.map((stock) => ({
      id: Number(stock.id),
      orderId: stock.order.id,
      orderCode: stock.order.code,
      orderName: stock.order.name,
      siteId: stock.order.site_id,
      employeeId: stock.order.employee_id,
      isSbRelated: stock.order.is_sb_related,
      orderStatusId: stock.order.order_status_id,
      projectId: stock.order.project.id,
      projectName: stock.order.project.name,
      projectCode: stock.order.project.code,
      departmentId: stock.order.project.department.id,
      departmentName: stock.order.project.department.name,
      departmentCode: stock.order.project.department.code,
      amountPreTax: stock.amount_pre_tax,
      recordingDate: stock.recording_date,
      category: stock.category,
      remarks: stock.remarks,
      createdAt: stock.created_at,
      updatedAt: stock.updated_at,
    }))
  }

  return {
    stocks,
    fetchStocks,
    fetchStocksFromSearch,
  }
})
