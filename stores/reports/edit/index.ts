import type { GetConstructionFinancialApiResponse } from '@/stores/reports/edit/types/api'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

export const useReportEditStore = defineStore('reportEdit', () => {
  const { get, post, delete: del } = useAuthenticatedFetch()

  // 完成未成レポートの全データ
  // MEMO: 最大2レコード（完成未成の元レコード、仕掛後にできたレコード）
  const constructionFinancial = ref<ConstructionFinancialData[]>([])

  const { isWipReport } = useReportsJudgement()

  // 完成未成のレコード
  const sourceRecords = computed(() =>
    constructionFinancial.value.filter((record) => !isWipReport(record))
  )

  // 仕掛処理後（仕掛後にできた）のレコード
  const processedRecords = computed(() =>
    constructionFinancial.value.filter((record) => isWipReport(record))
  )

  // レコードが存在するかどうか
  const hasRecords = computed(() => constructionFinancial.value.length > 0)

  // 完成未成のレコードが存在するかどうか
  const hasSourceRecords = computed(() => sourceRecords.value.length > 0)

  // 仕掛処理後（仕掛後にできた）のレコードが存在するかどうか
  const hasProcessedRecords = computed(() => processedRecords.value.length > 0)

  // 完成未成のレコードの中で完了済みのものが存在するかどうか
  const hasCompletedSourceRecords = computed(() =>
    sourceRecords.value.some((record) => record.isDone)
  )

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
      const queryParams: { 'order-id'?: string; 'recording-date'?: string } = {}
      if (params?.orderId) queryParams['order-id'] = params.orderId
      if (params?.year && params?.month)
        queryParams['recording-date'] = params.year + '-' + params.month + '-01'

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

  // 完成報告（未成工事の完成）
  // MEMO: 元レコードのみ完成報告、仕掛後レコードは完成報告できない仕様
  const completeConstruction = async () => {
    const financeId = sourceRecords.value[0].id
    await post(`/v1/finances/${financeId}/complete`)
  }

  // 完成取り消し（完成工事の完成取り消し）
  // MEMO: 元レコードのみ完成取り消し、仕掛後レコードは完成取り消しできない仕様
  const cancelCompletion = async () => {
    const financeId = sourceRecords.value[0].id
    await del(`/v1/finances/${financeId}/complete`)
  }

  // 備考欄の更新
  const updateRemarks = async (id: number, remarks: string) => {
    await post(`/v1/finances/${id}/remarks`, {
      remarks,
    })
  }

  return {
    constructionFinancial,
    sourceRecords,
    processedRecords,
    hasRecords,
    hasSourceRecords,
    hasProcessedRecords,
    hasCompletedSourceRecords,
    fetchConstructionFinancial,
    resetStore,
    completeConstruction,
    cancelCompletion,
    updateRemarks,
  }
})
