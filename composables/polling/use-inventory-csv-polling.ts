import type { JobResult } from '~/stores/jobs/types'

/**
 * 在庫CSV用ポーリングcomposable
 * 在庫CSVアップロードのジョブステータスを定期的に確認する
 */
export const useInventoryCsvPolling = () => {
  const { getUploadResult } = useInventoryApiStore()
  const jobStore = useJobStore()
  const { updateJobStatus, startGlobalPolling, stopGlobalPolling } = jobStore

  /**
   * 在庫CSVジョブのポーリングを開始する（グローバル）
   */
  const startInventoryJobPolling = async (jobId: string) => {
    const pollFunction = async () => {
      try {
        const apiResult = await getUploadResult(jobId)
        const result = {
          ...apiResult,
          errorDetail: apiResult.errorDetail || undefined,
        } as JobResult

        updateJobStatus(result)
      } catch (error) {
        console.error(
          `在庫CSVポーリング中にエラーが発生しました (JobID: ${jobId}):`,
          error
        )
        throw error
      }
    }

    // グローバルポーリングを開始（在庫CSVは3秒間隔）
    startGlobalPolling(jobId, pollFunction, 3000)
  }

  /**
   * 在庫CSVジョブのポーリングを停止する
   */
  const stopInventoryJobPolling = (jobId: string) => {
    stopGlobalPolling(jobId)
  }

  return {
    startInventoryJobPolling,
    stopInventoryJobPolling,
  }
}
