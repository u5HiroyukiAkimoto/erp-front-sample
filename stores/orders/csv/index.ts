import type {
  GetCsvUrlRequest,
  GetUploadStatusResponse,
} from '~/stores/orders/types/job.ts'
import type { OrderCsvCompletedData } from '~/stores/orders/types/index.ts'
import type {
  OrderApiResponse,
  GetOrderCsvJobResultResponse,
} from '~/stores/orders/types/api.ts'

export const useOrderCsvStore = defineStore('creditCsv', () => {
  const completeItems = ref<OrderCsvCompletedData[]>([])
  const resetState = () => {
    completeItems.value = []
  }

  const convertApiRecordToFormData = (
    r: OrderApiResponse
  ): Omit<OrderCsvCompletedData, 'id'> => {
    return {
      code: r.code,
      name: r.name,
      siteId: r.site_id,
      orderStatusId: r.order_status_id,
      projectName: r.project_name,
      supplierName: r.supplier_name,
      creditsCount: r.credits_count,
      debitsCount: r.debits_count,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }
  }

  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/orders/csv/jobs/upload-url',
      payload
    )
    return {
      url: response.url,
      jobId: response.job_id,
    }
  }

  // completeItems 更新
  const getUploadTargetRecords = async (jobId: string) => {
    const response = await get<GetOrderCsvJobResultResponse>(
      `/v1/orders/csv/jobs/${jobId}/result`
    )

    // target_records を camelCase に変換して completeItems にセット
    if (response.target_records && Array.isArray(response.target_records)) {
      const converted = response.target_records.map(convertApiRecordToFormData)
      // フロント側で連番の id を明示的に割り当てる
      // 変換後のオブジェクトを直接構築して id を必ず含めることで警告を回避
      completeItems.value = converted.map((item, idx) => {
        const withId: OrderCsvCompletedData = {
          id: idx + 1,
          ...item,
        }
        return withId
      })
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetUploadStatusResponse>(
      `/v1/orders/csv/jobs/${jobId}/result`
    )
    return {
      jobId: response.job_id,
      status: response.status,
      errorDetail: response.error_detail,
      createdAt: response.created_at,
      updatedAt: response.updated_at,
    }
  }

  return {
    completeItems,
    resetState,
    getUploadUrl,
    getUploadTargetRecords,
    getUploadResult,
  }
})
