import type {
  GetReportsApiResponse,
  GetReportsParams,
} from '@/stores/reports/types/api'
import type { LocationQuery } from 'vue-router'
import type { ReportsData } from '@/components/containers/reports/types/index'
import type {
  SearchConditions,
  Status,
} from '@/components/containers/reports/types/search'

export const useReportStore = defineStore('report', () => {
  const dummyItems: GetReportsApiResponse[] = [
    {
      id: 1,
      order_id: 12,
      sales_amount: 11,
      outsourcing_cost: 111,
      outsourcing_cumulative: 111,
      outsourcing_unpaid: 1111,
      material_cost: 1111,
      material_cumulative: 1111,
      material_unpaid: 1111,
      recording_date: '2025-06-27',
      profit_margin: 1111,
      is_done: false,
      remarks: 'test',
      created_at: '2025-06-27T12:41:25',
      updated_at: '2025-06-27T12:41:25',
    },
    {
      id: 2,
      order_id: 2,
      sales_amount: 22,
      outsourcing_cost: 222,
      outsourcing_cumulative: 222,
      outsourcing_unpaid: 2222,
      material_cost: 2222,
      material_cumulative: 2222,
      material_unpaid: 2222,
      recording_date: '2025-06-27',
      profit_margin: 2222,
      is_done: false,
      remarks: 'test',
      created_at: '2025-06-27T12:41:25',
      updated_at: '2025-06-27T12:41:25',
    },
  ]

  const reports = ref<ReportsData[]>([])

  const fetchReport = async (query?: LocationQuery) => {
    const params = {
      ...query,
    }
    // API接続時に削除
    console.log('fetchReport - params', params)
    // API呼び出し
    // 一時的にダミーデータを使用
    reports.value = dummyItems.map((report) => {
      console.log('report', report)
      return {
        id: report.id,
        orderId: report.order_id,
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
    // 検索条件をAPIパラメータに変換
    const fieldMapping: Record<keyof SearchConditions, keyof GetReportsParams> =
      {
        targetMonth: 'target-month',
        code: 'code',
        siteId: 'site-id',
        status: 'status',
      }

    const params: GetReportsParams = {
      'target-month': '',
      code: '',
      'site-id': '',
      status: 'all',
    }

    Object.entries(searchConditions).forEach(([key, value]) => {
      if (value) {
        const apiKey = fieldMapping[key as keyof SearchConditions]
        if (apiKey === 'status') {
          params[apiKey] = value as Status
        } else if (apiKey) {
          params[apiKey] = String(value)
        }
      }
    })

    // API呼び出し

    reports.value = dummyItems.map((report) => ({
      id: report.id,
      orderId: report.order_id,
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
