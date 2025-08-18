import type { JobResult } from '~/stores/jobs/types'

/**
 * 在庫CSV用ポーリングcomposable
 * 在庫CSVアップロードのジョブステータスを定期的に確認する
 */
export const useInventoryCsvPolling = () => {
  const { getUploadResult } = useInventoryApiStore()
  const jobStore = useJobStore()
  const { updateJobStatus } = jobStore
  const { startPolling, stopPolling, isPolling } = usePolling()

  /**
   * 在庫CSVジョブのポーリングを開始する
   */
  const startInventoryJobPolling = async (jobId: string) => {
    const shouldStop = (result: JobResult) => {
      updateJobStatus(result)
      return result.status === 'COMPLETED' || result.status === 'FAILED'
    }

    try {
      const result = await startPolling(
        async () => {
          console.log('===============================')
          console.log(jobId)
          console.log('===============================')

          const apiResult = await getUploadResult(jobId)
          return {
            ...apiResult,
            errorDetail: apiResult.errorDetail || undefined,
          } as JobResult
        },
        shouldStop,
        3000, // 3秒間隔
        100 // 最大100回（5分間）
      )

      return result
    } catch (error) {
      console.error('在庫CSVポーリングエラー:', error)
      throw error
    }
  }

  return {
    startInventoryJobPolling,
    stopPolling,
    isPolling,
  }
}
