import type { GetReportApiResponse } from '@/stores/reports/edit/types/api'
import type { ReportsEditData } from '@/stores/reports/edit/types'

export const useReportEditStore = defineStore('reportEdit', () => {
  const dummyItems: ReportsEditData[] = [
    {
      id: '1',
      departmentId: 1,
      status: '完成',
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
      departmentId: 2,
      status: '未成',
      departmentCode: 'D002',
      departmentName: 'Marketing',
      projectId: 102,
      projectName: 'Project Beta',
      projectCode: 'P002',
      orderId: 1002,
      orderCode: 'O002',
      orderName: 'Order Two',
      salesAmount: 200000,
      subcontractingCostMonthly: 30000,
      subcontractingCostCumulative: 70000,
      subcontractingCostUnpaid: 15000,
      materialCostMonthly: 25000,
      materialCostCumulative: 60000,
      materialCostUnpaid: 10000,
      profitMargin: 0.25,
      recordingDate: '2023-10-02',
      remarks: 'Follow-up entry',
      createdAt: '2023-10-02T12:00:00Z',
      updatedAt: '2023-10-02T12:00:00Z',
      deletedAt: null,
    },
  ]

  const { get } = useAuthenticatedFetch()
  const report = ref<ReportsEditData[]>(dummyItems)

  const fetchReport = async () => {
    const response = await get<GetReportApiResponse[]>('/v1/reports')

    report.value = response.map((report) => ({
      id: report.id,
      departmentId: report.department_id,
      status: report.department_name === '完成' ? '完成' : '未成', // FIXME: テーブル設計にはない値なので同判断するか確認
      departmentCode: report.department_code,
      departmentName: report.department_name,
      projectId: report.project_id,
      projectName: report.project_name,
      projectCode: report.project_code,
      orderId: report.order_id,
      orderCode: report.order_code,
      orderName: report.order_name,
      salesAmount: report.sales_amount,
      subcontractingCostMonthly: report.subcontracting_cost_monthly,
      subcontractingCostCumulative: report.subcontracting_cost_cumulative,
      subcontractingCostUnpaid: report.subcontracting_cost_unpaid,
      materialCostMonthly: report.material_cost_monthly,
      materialCostCumulative: report.material_cost_cumulative,
      materialCostUnpaid: report.material_cost_unpaid,
      profitMargin: report.profit_margin,
      recordingDate: report.recording_date,
      remarks: report.remarks,
      createdAt: report.created_at,
      updatedAt: report.updated_at,
      deletedAt: report.deleted_at,
    }))
  }

  return {
    report,
    fetchReport,
  }
})
