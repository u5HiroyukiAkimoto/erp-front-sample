import type {
  GetReportsApiResponse,
  GetReportsParams,
} from '@/stores/reports/types/api'
import type { LocationQuery } from 'vue-router'
import type { ReportsData } from '@/components/containers/reports/types/index'
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

export const useReportStore = defineStore('report', () => {
  const { get } = useAuthenticatedFetch()

  const reports = ref<ReportsData[]>([])

  const setSearchCondition = (
    searchConditions: SearchConditions | LocationQuery,
    params: GetReportsParams
  ) => {
    const fieldMapping: Record<keyof SearchConditions, keyof GetReportsParams> =
      {
        targetMonth: 'recording-date',
        code: 'order-code',
        siteId: 'site-id',
        status: 'is-done',
      }

    Object.entries(searchConditions).forEach(([key, value]) => {
      if (value) {
        const apiKey = fieldMapping[key as keyof SearchConditions]
        if (apiKey === 'is-done') {
          if (value !== 'all') {
            params[apiKey] = value === 'finished'
          }
        } else if (apiKey === 'recording-date') {
          const parsed = dayjs(value, 'YYYY-MM-DD', true)
          if (!value || !parsed.isValid()) {
            params[apiKey] = dayjs()
              .subtract(1, 'month')
              .startOf('day')
              .format('YYYY-MM-DD')
          } else {
            params[apiKey] = dayjs(value).format('YYYY-MM-DD')
          }
        } else if (apiKey) {
          params[apiKey] = value
        }
      }
    })
  }

  const fetchReport = async (query?: LocationQuery) => {
    const params: GetReportsParams = {}
    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        if (key === 'recording-date') {
          const adjustValue = Array.isArray(value) ? value[0] : value
          if (!value || dayjs(adjustValue, 'YYYY-MM-DD', true).isValid()) {
            params[key] = dayjs()
              .subtract(1, 'month')
              .startOf('day')
              .format('YYYY-MM-DD')
          } else {
            params[key] = dayjs(adjustValue).format('YYYY-MM-DD')
          }
        } else if (key === 'is-done') {
          if (value !== 'all') params[key] = value === 'finished'
        } else if (key === 'order-code' || key === 'site-id') {
          const adjustValue = Array.isArray(value) ? value[0] : value
          params[key] = String(adjustValue)
        }
      })
    }

    const response = await get<GetReportsApiResponse[]>('/v1/finances', {
      params,
    })
    reports.value = response.map((report) => {
      return {
        id: report.id,
        order: report.order,
        salesAmount: report.sales_amount,
        outsourcingCost: report.outsourcing_cost,
        outsourcingCumulative: report.outsourcing_cumulative,
        outsourcingUnpaid: report.outsourcing_unpaid,
        materialCost: report.material_cost,
        materialCumulative: report.material_cumulative,
        materialUnpaid: report.material_unpaid,
        recordingDate: report.recording_date,
        profitMargin: report.profit_margin,
        isDone: report.is_done,
        remarks: report.remarks,
        createdAt: report.created_at,
        updatedAt: report.updated_at,
      }
    })
  }

  const fetchReportsFromSearch = async (searchConditions: SearchConditions) => {
    const params: GetReportsParams = {}

    setSearchCondition(searchConditions, params)

    const response = await get<GetReportsApiResponse[]>('/v1/finances', {
      params,
    })

    reports.value = response.map((report) => ({
      id: report.id,
      order: report.order,
      salesAmount: report.sales_amount,
      outsourcingCost: report.outsourcing_cost,
      outsourcingCumulative: report.outsourcing_cumulative,
      outsourcingUnpaid: report.outsourcing_unpaid,
      materialCost: report.material_cost,
      materialCumulative: report.material_cumulative,
      materialUnpaid: report.material_unpaid,
      recordingDate: report.recording_date,
      profitMargin: report.profit_margin,
      isDone: report.is_done,
      remarks: report.remarks,
      createdAt: report.created_at,
      updatedAt: report.updated_at,
    }))
  }

  return {
    reports,
    fetchReport,
    fetchReportsFromSearch,
  }
})
