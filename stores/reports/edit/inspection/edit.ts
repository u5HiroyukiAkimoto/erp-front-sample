import type {
  InspectionApi,
  CreateInspectionRequest,
} from '@/stores/reports/edit/inspection/types/api'
import type { Inspection } from '@/stores/reports/edit/inspection/types'
import type { ApiSuccessResponse } from '@/stores/types/api'

const initialInspection: Inspection = {
  id: 0,
  materialCost: 0,
  outsourcingCost: 0,
  constructionFinancialId: '',
  employeeId: 0,
  lastName: '',
  firstName: '',
  createdAt: '',
  updatedAt: '',
}

export const useInspectionEditStore = defineStore('inspectionEdit', () => {
  // eslint-disable-next-line no-unused-vars
  const { get: _get, post, put, delete: del } = useAuthenticatedFetch()

  // 他ストアへの依存は排除（コンポーネントから必要値を受け取る）

  // 編集中の仕掛処理データ
  const inspection = ref<Inspection>({ ...initialInspection })

  // APIレスポンスをフロントエンド用データに変換
  // eslint-disable-next-line no-unused-vars
  const _transformApiResponse = (apiData: InspectionApi): Inspection => {
    return {
      id: apiData.id,
      materialCost: apiData.material_cost,
      outsourcingCost: apiData.outsourcing_cost,
      constructionFinancialId: apiData.financial_id,
      employeeId: apiData.employee_id,
      lastName: apiData.last_name,
      firstName: apiData.first_name,
      createdAt: apiData.created_at,
      updatedAt: apiData.updated_at,
    }
  }

  // フロントエンド用データをAPI用データに変換（作成用）
  const transformToCreateRequest = (
    data: Inspection
  ): CreateInspectionRequest => {
    return {
      material_cost: data.materialCost,
      outsourcing_cost: data.outsourcingCost,
      financial_id: data.constructionFinancialId,
    }
  }

  // フロントエンド用データをAPI用データに変換（更新用）
  // 既存の /v1/finances/wip 系 API では使用しないため未定義

  /**
   * 指定された仕掛処理の詳細を取得
   */
  const getInspection = async (
    // eslint-disable-next-line no-unused-vars
    _inspectionId: string
  ): Promise<Inspection> => {
    // TODO: 一時的なダミーデータ（API実装後に削除）
    const dummyData: Inspection = {
      id: 1,
      materialCost: 150000,
      outsourcingCost: 250000,
      constructionFinancialId: 'cf-001',
      employeeId: 1,
      lastName: '山田',
      firstName: '太郎',
      createdAt: '2025-08-01T10:00:00',
      updatedAt: '2025-08-01T10:00:00',
    }

    // ダミーデータを設定
    inspection.value = dummyData
    return dummyData

    // 実際のAPI呼び出し（現在はコメントアウト）
    // const response = await _get<InspectionApi>(
    //   `/v1/inspections/${_inspectionId}`
    // )
    // const transformedData = _transformApiResponse(response)
    // inspection.value = transformedData
    // return transformedData
  }

  /**
   * 仕掛処理を作成
   */
  const createInspection = async (): Promise<
    ApiSuccessResponse<Record<string, unknown>>
  > => {
    if (!inspection.value) {
      throw new Error('仕掛処理データが設定されていません')
    }
    const requestData = transformToCreateRequest(inspection.value)
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/inspections',
      requestData
    )
  }

  /**
   * 仕掛（WIP）の新規登録 or 編集
   * processedRecords の有無で POST/PUT を切り替える
   */
  const updateInspection = async ({
    orderId,
    date,
    materialCost,
    materialCumulative,
    outsourcingCost,
    outsourcingCumulative,
    finishedFinanceId,
  }: {
    orderId: string
    date: string
    materialCost: number
    materialCumulative: number
    outsourcingCost: number
    outsourcingCumulative: number
    finishedFinanceId?: number
  }): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    const payload = {
      order_id: Number(orderId),
      recording_date: date,
      outsourcing_cost: outsourcingCost,
      outsourcing_cumulative: outsourcingCumulative,
      material_cost: materialCost,
      material_cumulative: materialCumulative,
    }

    if (typeof finishedFinanceId === 'number') {
      return await put<ApiSuccessResponse<Record<string, unknown>>>(
        `/v1/finances/wip/${finishedFinanceId}`,
        { finished_finance_id: finishedFinanceId, ...payload }
      )
    }

    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/finances/wip`,
      payload
    )
  }

  /**
   * 仕掛処理を削除
   */
  const deleteInspection = async (
    inspectionId: string
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    if (!inspection.value) {
      throw new Error('仕掛処理データが設定されていません')
    }
    return await del<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/inspections/${inspectionId}`,
      {}
    )
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    inspection.value = { ...initialInspection }
  }

  // 計算されたプロパティ
  const hasData = computed(() => inspection.value !== null)

  return {
    // データ
    inspection,

    // 計算されたプロパティ
    hasData,

    // アクション
    getInspection,
    createInspection,
    updateInspection,
    deleteInspection,
    resetStore,
  }
})
