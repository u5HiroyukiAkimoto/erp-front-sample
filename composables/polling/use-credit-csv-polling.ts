import type { JobResult } from '~/stores/jobs/types'

/**
 * 入金CSV用ポーリング
 */
export const useCreditCsvPolling = () => {
  // 修正ポイント: ストア名を合わせる
  const { getUploadResult, getUploadTargetRecords } = useCreditCsvStore()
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
      // ジョブが完了したら該当の登録データを取得してテーブルを更新する
      if (apiResult.status === 'COMPLETED') {
        try {
          await getUploadTargetRecords(jobId)
          // ユーザーに通知
          const { showSuccess } = useSnackbarStore()
          showSuccess('CSVインポートが完了しました。一覧を確認してください。')
        } catch (err) {
          // 失敗してもポーリング中止は startGlobalPolling 側で制御されるためログのみ
          console.error('getUploadTargetRecords error', err)
        }
      }
    }
    // 在庫と同じく 3s 間隔（必要なら調整可）
    startGlobalPolling(jobId, tick, 3000)
  }

  const stopCreditJobPolling = (jobId: string) => {
    stopGlobalPolling(jobId)
  }

  return { startCreditJobPolling, stopCreditJobPolling }
}
