import type { JobResult } from '~/stores/jobs/types'

/**
 * 入金CSV用ポーリング
 */
export const useCreditCsvPolling = () => {
  // 修正ポイント: ストア名を合わせる
  const { getUploadResult } = useCreditCsvApiStore()
  const jobStore = useJobStore()
  const { updateJobStatus, startGlobalPolling, stopGlobalPolling } = jobStore

  const startCreditJobPolling = async (jobId: string) => {
    const tick = async () => {
      const apiResult = await getUploadResult(jobId)
      const result: JobResult = {
        jobId: apiResult.jobId,
        status: apiResult.status,
        errorDetail: apiResult.errorDetail || undefined,
        createdAt: apiResult.createdAt,
        updatedAt: apiResult.updatedAt,
      }
      updateJobStatus(result)
    }
    // 在庫と同じく 3s 間隔（必要なら調整可）
    startGlobalPolling(jobId, tick, 3000)
  }

  const stopCreditJobPolling = (jobId: string) => {
    stopGlobalPolling(jobId)
  }

  return { startCreditJobPolling, stopCreditJobPolling }
}
