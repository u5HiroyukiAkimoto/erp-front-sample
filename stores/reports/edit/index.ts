import type { GetReportApiResponse } from '@/stores/reports/edit/types/api'
import type { ReportsEditData } from '@/stores/reports/edit/types'

export const useReportEditStore = defineStore('reportEdit', () => {
  const dummyItems: ReportsEditData = {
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
  }

  const { get } = useAuthenticatedFetch()
  const report = ref<ReportsEditData>(dummyItems)

  const isCompleted = computed(() => report.value.status === '完成')

  const fetchReport = async () => {
    const response = await get<GetReportApiResponse>('/v1/reports')

    report.value = {
      id: response.id,
      departmentId: response.department_id,
      status: response.department_name === '完成' ? '完成' : '未成', // FIXME: テーブル設計にはない値なので同判断するか確認
      departmentCode: response.department_code,
      departmentName: response.department_name,
      projectId: response.project_id,
      projectName: response.project_name,
      projectCode: response.project_code,
      orderId: response.order_id,
      orderCode: response.order_code,
      orderName: response.order_name,
      salesAmount: response.sales_amount,
      subcontractingCostMonthly: response.subcontracting_cost_monthly,
      subcontractingCostCumulative: response.subcontracting_cost_cumulative,
      subcontractingCostUnpaid: response.subcontracting_cost_unpaid,
      materialCostMonthly: response.material_cost_monthly,
      materialCostCumulative: response.material_cost_cumulative,
      materialCostUnpaid: response.material_cost_unpaid,
      profitMargin: response.profit_margin,
      recordingDate: response.recording_date,
      remarks: response.remarks,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
      deletedAt: response.deleted_at,
    }
  }

  return {
    report,
    isCompleted,
    fetchReport,
  }
})
