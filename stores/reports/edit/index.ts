import type { GetConstructionFinancialApiResponse } from '@/stores/reports/edit/types/api'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

export const useReportEditStore = defineStore('reportEdit', () => {
  const { get, post } = useAuthenticatedFetch()

  // 完成未成レポートの全データ
  const constructionFinancial = ref<ConstructionFinancialData[]>([])

  // 仕掛処理前のレコード
  const pendingRecords = computed(() =>
    constructionFinancial.value.filter((record) => record.salesAmount > 0)
  )

  // 仕掛処理後のレコード
  const completedRecords = computed(() =>
    constructionFinancial.value.filter((record) => record.salesAmount === 0)
  )

  // レコードが存在するかどうか
  const hasRecords = computed(() => constructionFinancial.value.length > 0)

  // 仕掛処理前のレコードが存在するかどうか
  const hasPendingRecords = computed(() => pendingRecords.value.length > 0)

  // 仕掛処理後のレコードが存在するかどうか
  const hasCompletedRecords = computed(() => completedRecords.value.length > 0)

  // APIレスポンスを内部型に変換
  const transformApiResponse = (
    apiData: GetConstructionFinancialApiResponse
  ): ConstructionFinancialData[] => {
    return apiData.map((record) => ({
      id: record.id,
      orderCode: record.order.code,
      orderEmployeeId: record.order.employee_id,
      orderId: record.order.id,
      orderIsSbRelated: record.order.is_sb_related,
      orderName: record.order.name,
      orderStatusId: record.order.order_status_id,
      orderProjectId: record.order.project_id,
      orderSiteId: record.order.site_id,
      salesAmount: record.sales_amount,
      outsourcingCost: record.outsourcing_cost,
      outsourcingCumulative: record.outsourcing_cumulative,
      outsourcingUnpaid: record.outsourcing_unpaid,
      materialCost: record.material_cost,
      materialCumulative: record.material_cumulative,
      materialUnpaid: record.material_unpaid,
      recordingDate: record.recording_date,
      profitMargin: record.profit_margin,
      isDone: record.is_done,
      remarks: record.remarks,
      createdAt: record.created_at,
      updatedAt: record.updated_at,
    }))
  }

  // 完成未成レポートデータを取得
  const fetchConstructionFinancial = async (params?: {
    orderId?: string
    year?: string
    month?: string
  }) => {
    try {
      // パラメータに応じてクエリパラメータを構築
      const queryParams: { financial_id?: string; recording_date?: string } = {}
      if (params?.orderId) queryParams['financial_id'] = params.orderId
      if (params?.year && params?.month)
        queryParams['recording_date'] = params.year + '-' + params.month + '-01'

      const response = await get<GetConstructionFinancialApiResponse>(
        '/v1/finances',
        {
          params: queryParams,
        }
      )

      constructionFinancial.value = transformApiResponse(response)

      return constructionFinancial.value
    } catch (error) {
      console.error('完成未成レポートの取得に失敗しました:', error)
      throw error
    }
  }

  // ストアのリセット
  const resetStore = () => {
    constructionFinancial.value = []
  }

  // 備考欄の更新
  const updateRemarks = async (id: number, remarks: string) => {
    await post(`/v1/finances/${id}/remarks`, {
      remarks,
    })
  }

  return {
    constructionFinancial,
    pendingRecords,
    completedRecords,
    hasRecords,
    hasPendingRecords,
    hasCompletedRecords,
    fetchConstructionFinancial,
    resetStore,
    updateRemarks,
  }
})
