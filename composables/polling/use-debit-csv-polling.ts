import type { JobResult } from '~/stores/jobs/types'

/**
 * 出金CSV用ポーリング
 */
export const useDebitCsvPolling = () => {
  const { getUploadResult, getUploadTargetRecords } = useDebitCsvStore()
  const jobStore = useJobStore()
  const { updateJobStatus, startGlobalPolling, stopGlobalPolling } = jobStore

  const startDebitJobPolling = async (jobId: string) => {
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
      if (apiResult.status === 'COMPLETED') {
        try {
          await getUploadTargetRecords(jobId)
          const { showSuccess } = useSnackbarStore()
          showSuccess('CSVインポートが完了しました。一覧を確認してください。')
        } catch (err) {
          console.error('getUploadTargetRecords error', err)
        }
      }
    }
    startGlobalPolling(jobId, tick, 3000)
  }

  const stopDebitJobPolling = (jobId: string) => {
    stopGlobalPolling(jobId)
  }

  return { startDebitJobPolling, stopDebitJobPolling }
}
