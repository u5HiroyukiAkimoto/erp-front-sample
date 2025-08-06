import type {
  GetReportsApiResponse,
  GetReportsParams,
} from '@/stores/reports/types/api'
import type { LocationQuery } from 'vue-router'
import type {
  SearchConditions,
  Status,
} from '@/components/containers/reports/types/search'

export const useReportStore = defineStore('report', () => {
  const dummyItems: GetReportsApiResponse[] = [
    {
      id: '1',
      departmentId: 1,
      status: '未成',
      departmentCode: 'D001',
      departmentName: 'Sales',
      projectId: 101,
      projectName: 'Project Alpha',
      projectCode: 'P001',
      orderId: 1001,
      orderCode: 'O001',
      orderName: 'Order One',
      salesAmount: 100000,
      subcontractingCostMonthly: 20000,
      subcontractingCostCumulative: 50000,
      subcontractingCostUnpaid: 10000,
      materialCostMonthly: 15000,
      materialCostCumulative: 30000,
      materialCostUnpaid: 5000,
      profitMargin: 0.3,
      recordingDate: '2023-10-01',
      remarks: 'Initial entry',
      createdAt: '2023-10-01T12:00:00Z',
      updatedAt: '2023-10-01T12:00:00Z',
      deletedAt: null,
    },
    {
      id: '2',
      departmentId: 1,
      status: '未成',
      departmentCode: 'D001',
      departmentName: 'Sales',
      projectId: 101,
      projectName: 'Project Alpha',
      projectCode: 'P001',
      orderId: 2002,
      orderCode: 'O001',
      orderName: 'Order Two',
      salesAmount: 200000,
      subcontractingCostMonthly: 40000,
      subcontractingCostCumulative: 100000,
      subcontractingCostUnpaid: 20000,
      materialCostMonthly: 30000,
      materialCostCumulative: 60000,
      materialCostUnpaid: 10000,
      profitMargin: 0.6,
      recordingDate: '2025-08-04',
      remarks: 'Initial entry',
      updatedAt: '2025-08-04T19:00:00Z',
      createdAt: '2025-08-04T19:00:00Z',
      deletedAt: null,
    },
  ]

  const reports = ref<GetReportsApiResponse[]>(dummyItems)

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
        departmentId: report.departmentId,
        status: report.status, // FIXME: テーブル設計にはない値なので同判断するか確認
        departmentCode: report.departmentCode,
        departmentName: report.departmentName,
        projectId: report.projectId,
        projectName: report.projectName,
        projectCode: report.projectCode,
        orderId: report.orderId,
        orderCode: report.orderCode,
        orderName: report.orderName,
        salesAmount: report.salesAmount,
        subcontractingCostMonthly: report.subcontractingCostMonthly,
        subcontractingCostCumulative: report.subcontractingCostCumulative,
        subcontractingCostUnpaid: report.subcontractingCostUnpaid,
        materialCostMonthly: report.materialCostMonthly,
        materialCostCumulative: report.materialCostCumulative,
        materialCostUnpaid: report.materialCostUnpaid,
        profitMargin: report.profitMargin,
        recordingDate: report.recordingDate,
        remarks: report.remarks,
        createdAt: report.createdAt,
        updatedAt: report.updatedAt,
        deletedAt: report.deletedAt,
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
      departmentId: report.departmentId,
      status: report.status, // FIXME: テーブル設計にはない値なので同判断するか確認
      departmentCode: report.departmentCode,
      departmentName: report.departmentName,
      projectId: report.projectId,
      projectName: report.projectName,
      projectCode: report.projectCode,
      orderId: report.orderId,
      orderCode: report.orderCode,
      orderName: report.orderName,
      salesAmount: report.salesAmount,
      subcontractingCostMonthly: report.subcontractingCostMonthly,
      subcontractingCostCumulative: report.subcontractingCostCumulative,
      subcontractingCostUnpaid: report.subcontractingCostUnpaid,
      materialCostMonthly: report.materialCostMonthly,
      materialCostCumulative: report.materialCostCumulative,
      materialCostUnpaid: report.materialCostUnpaid,
      profitMargin: report.profitMargin,
      recordingDate: report.recordingDate,
      remarks: report.remarks,
      createdAt: report.createdAt,
      updatedAt: report.updatedAt,
      deletedAt: report.deletedAt,
    }))
  }

  return {
    reports,
    fetchReport,
    fetchReportsFromSearch,
  }
})
