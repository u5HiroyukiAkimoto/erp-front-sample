import type {
  GetCsvUrlRequest,
  ResultResponse,
} from '~/stores/inventory-withdrawals/types/api'

export const useInventoryApiStore = defineStore('inventoryApi', () => {
  const { get, post } = useAuthenticatedFetch()

  // アップロードURL取得
  const getUploadUrl = async (fileName: string) => {
    const payload: GetCsvUrlRequest = { file_name: fileName }
    const res = await post<{ url: string; job_id: string }>(
      '/v1/inventory-withdrawals/csv/jobs/upload-url',
      payload
    )
    return res
  }

  // ジョブ結果取得
  const getUploadResult = async (jobId: string) => {
    const res = await get<ResultResponse>(
      `/v1/inventory-withdrawals/csv/jobs/${jobId}/result`
    )
    return res
  }

  return {
    getUploadUrl,
    getUploadResult,
  }
})
