import type {
  GetCsvUrlRequest,
  GetUploadStatusResponse,
} from '~/stores/inventory-withdrawals/types/api'
import type {} from '~/stores/inventory-withdrawals/types/'

export const useInventoryApiStore = defineStore('inventoryApi', () => {
  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const response = await post<{ url: string; job_id: string }>(
      '/v1/inventory-withdrawals/csv/jobs/upload-url',
      payload
    )
    return {
      url: response.url,
      jobId: response.job_id,
    }
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const response = await get<GetUploadStatusResponse>(
      `/v1/inventory-withdrawals/csv/jobs/${jobId}/result`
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
    getUploadUrl,
    getUploadResult,
  }
})
