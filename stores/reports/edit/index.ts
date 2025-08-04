import type { GetReportApiResponse } from '@/stores/reports/edit/types/api'
import type {
  ReportsEditData,
  InspectionUpdateParams,
} from '@/stores/reports/edit/types'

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

  const initInspectionFormData: InspectionUpdateParams = {
    materialCost: 0,
    subcontractingCost: 0,
  }

  const { get } = useAuthenticatedFetch()
  const report = ref<ReportsEditData>(dummyItems)
  const inspectionFormData = ref<InspectionUpdateParams>(initInspectionFormData)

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

  // 仕掛処理の保存
  const saveInspection = async (
    reportId: string,
    year: string,
    month: string,
    data: InspectionUpdateParams
  ) => {
    try {
      // TODO: API呼び出しの実装
      console.log('仕掛処理API呼び出し:', {
        reportId,
        year,
        month,
        data,
      })

      // ダミーデータの更新（実際のAPIが実装されるまで）
      report.value = {
        ...report.value,
        materialCostMonthly: data.materialCost,
        subcontractingCostMonthly: data.subcontractingCost,
        updatedAt: new Date().toISOString(),
      }

      return true
    } catch (error) {
      console.error('仕掛処理保存エラー:', error)
      throw error
    }
  }

  return {
    report,
    inspectionFormData,
    isCompleted,
    fetchReport,
    saveInspection,
  }
})
