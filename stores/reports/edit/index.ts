import type { GetConstructionFinancialApiResponse } from '@/stores/reports/edit/types/api'
import type {
  ConstructionFinancialData,
  InspectionUpdateParams,
} from '@/stores/reports/edit/types'

export const useReportEditStore = defineStore('reportEdit', () => {
  const { get } = useAuthenticatedFetch()

  // 完成未成レポートの全データ
  const constructionFinancial = ref<ConstructionFinancialData[]>([])

  // 仕掛処理前のレコード（is_done: false）
  const pendingRecords = computed(() =>
    constructionFinancial.value.filter((record) => !record.isDone)
  )

  // 仕掛処理後のレコード（is_done: true）
  const completedRecords = computed(() =>
    constructionFinancial.value.filter((record) => record.isDone)
  )

  const initInspectionFormData: InspectionUpdateParams = {
    materialCost: 0,
    outsourcingCost: 0,
  }

  const inspectionFormData = ref<InspectionUpdateParams>(initInspectionFormData)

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
      orderId: record.order_id,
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
    id?: string
    year?: string
    month?: string
  }) => {
    try {
      // TODO: パラメータに応じてクエリパラメータを構築
      const queryParams = new URLSearchParams()
      if (params?.id) queryParams.append('construction_financial_id', params.id)
      if (params?.year) queryParams.append('year', params.year)
      if (params?.month) queryParams.append('month', params.month)

      const url = `/construction-financials${
        queryParams.toString() ? `?${queryParams.toString()}` : ''
      }`
      const response = await get<GetConstructionFinancialApiResponse>(url)

      constructionFinancial.value = transformApiResponse(response)

      return constructionFinancial.value
    } catch (error) {
      console.error('完成未成レポートの取得に失敗しました:', error)
      throw error
    }
  }

  // 仕掛処理の保存
  const saveInspection = async ({
    id,
    year,
    month,
  }: {
    id: string
    year: string
    month: string
  }) => {
    try {
      // TODO: API呼び出しの実装
      console.log('仕掛処理API呼び出し:', {
        id,
        year,
        month,
        data: inspectionFormData.value,
      })

      // 成功時にデータを再取得
      await fetchConstructionFinancial({ id, year, month })

      return true
    } catch (error) {
      console.error('仕掛処理の保存に失敗しました:', error)
      throw error
    }
  }

  // ストアのリセット
  const resetStore = () => {
    constructionFinancial.value = []
    inspectionFormData.value = { ...initInspectionFormData }
  }

  return {
    constructionFinancial,
    pendingRecords,
    completedRecords,
    inspectionFormData,
    hasRecords,
    hasPendingRecords,
    hasCompletedRecords,
    fetchConstructionFinancial,
    saveInspection,
    resetStore,
  }
})
