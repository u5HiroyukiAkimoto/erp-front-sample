import type {
  CreateInspectionRequest,
  UpdateInspectionRequest,
} from '@/stores/reports/edit/inspection/types/api'
import type { Inspection } from '@/stores/reports/edit/inspection/types'
import type { ApiSuccessResponse } from '@/stores/types/api'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

const initialInspection: Inspection = {
  id: 0,
  recordingDate: '',
  outsourcingCost: 0,
  outsourcingCumulative: 0,
  materialCost: 0,
  materialCumulative: 0,
}

export const useInspectionEditStore = defineStore('inspectionEdit', () => {
  const { post, put } = useAuthenticatedFetch()

  // 編集中の仕掛処理データ
  const inspection = ref<Inspection>({ ...initialInspection })

  const setInspection = (data: ConstructionFinancialData) => {
    inspection.value = {
      id: data.id,
      recordingDate: data.recordingDate,
      outsourcingCost: data.outsourcingCost,
      outsourcingCumulative: data.outsourcingCumulative,
      materialCost: data.materialCost,
      materialCumulative: data.materialCumulative,
    }
  }

  /**
   * 仕掛処理を作成
   */
  const createInspection = async (
    orderId: number
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    const params: CreateInspectionRequest = {
      order_id: orderId,
      recording_date: inspection.value.recordingDate,
      outsourcing_cost: inspection.value.outsourcingCost,
      outsourcing_cumulative: inspection.value.outsourcingCumulative,
      material_cost: inspection.value.materialCost,
      material_cumulative: inspection.value.materialCumulative,
    }
    return await post<ApiSuccessResponse<Record<string, unknown>>>(
      '/v1/finances/wip',
      params
    )
  }

  const updateInspection = async (
    finishedFinanceId: number,
    unfinishedFinanceId: number
  ): Promise<ApiSuccessResponse<Record<string, unknown>>> => {
    const params: UpdateInspectionRequest = {
      finished_finance_id: finishedFinanceId,
      recording_date: inspection.value.recordingDate,
      outsourcing_cost: inspection.value.outsourcingCost,
      outsourcing_cumulative: inspection.value.outsourcingCumulative,
      material_cost: inspection.value.materialCost,
      material_cumulative: inspection.value.materialCumulative,
    }
    return await put<ApiSuccessResponse<Record<string, unknown>>>(
      `/v1/finances/wip/${unfinishedFinanceId}`,
      params
    )
  }

  /**
   * ストアをリセット
   */
  const resetStore = () => {
    inspection.value = { ...initialInspection }
  }

  return {
    // データ
    inspection,
    // アクション
    setInspection,
    createInspection,
    updateInspection,
    resetStore,
  }
})
