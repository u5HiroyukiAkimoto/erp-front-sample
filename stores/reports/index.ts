import type {
  GetReportsApiResponse,
  GetReportsParams,
  FieldMappingType,
  PostFinanceCompletionParams,
  DeleteFinanceCompletionParams,
} from '@/stores/reports/types/api'
import type { LocationQuery } from 'vue-router'
import type { ReportsData } from '@/components/containers/reports/types/index'
import type { SearchConditions } from '@/components/containers/reports/types/search'

export const useReportStore = defineStore('report', () => {
  const { get, post, delete: del } = useAuthenticatedFetch()

  const { queryExtraction } = useReportsSearchQuery()

  const reports = ref<ReportsData[]>([])

  const selectedRecords = ref<ReportsData['id'][]>([])

  const setSearchCondition = (
    searchConditions: SearchConditions | LocationQuery,
    params: GetReportsParams
  ) => {
    const fieldMapping: FieldMappingType = {
      recordingDate: 'recording-date',
      orderCode: 'order-code',
      siteId: 'site-id',
      isDone: 'is-done',
    }
    queryExtraction(searchConditions, fieldMapping, params)
  }

  const fetchReport = async (query?: LocationQuery) => {
    const params: GetReportsParams = {}
    if (query) {
      setSearchCondition(query, params)
    }

    const response = await get<GetReportsApiResponse[]>('/v1/finances', {
      params,
    })
    reports.value = response.map((report) => {
      return {
        id: report.id,
        orderCode: report.order.code,
        orderEmployeeId: report.order.employee_id,
        orderId: report.order.id,
        orderIsSbRelated: report.order.is_sb_related,
        orderName: report.order.name,
        orderStatusId: report.order.order_status_id,
        orderProjectId: report.order.project_id,
        orderSiteId: report.order.site_id,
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
      orderCode: report.order.code,
      orderEmployeeId: report.order.employee_id,
      orderId: report.order.id,
      orderIsSbRelated: report.order.is_sb_related,
      orderName: report.order.name,
      orderStatusId: report.order.order_status_id,
      orderProjectId: report.order.project_id,
      orderSiteId: report.order.site_id,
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

  const resetSelectedRecords = () => {
    selectedRecords.value = []
  }

  const postCompletionReport = async () => {
    const params: PostFinanceCompletionParams = {
      finance_ids: selectedRecords.value,
    }
    await post('/v1/finances/complete', params)
  }

  const deleteCompletionReport = async () => {
    const params: DeleteFinanceCompletionParams = {
      finance_ids: selectedRecords.value,
    }
    await del('/v1/finances/complete', params)
  }

  return {
    reports,
    fetchReport,
    fetchReportsFromSearch,
    selectedRecords,
    resetSelectedRecords,
    postCompletionReport,
    deleteCompletionReport,
  }
})
