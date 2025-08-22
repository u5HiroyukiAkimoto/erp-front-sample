/**
 * ジョブ復元管理composable
 * アプリケーション起動時にcookieからジョブを復元し、ポーリングを再開する
 */
export const useJobRestore = () => {
  const jobStore = useJobStore()
  const { restoreJobsFromCookie } = jobStore
  const { getActiveJobs } = storeToRefs(jobStore)
  const { startPollingByJobType } = useJobPollingRegistry()
  const isInitialized = ref(false)

  /**
   * ジョブを復元してポーリングを再開する
   */
  const initializeJobs = async () => {
    if (isInitialized.value) return

    // cookieからジョブを復元
    restoreJobsFromCookie()

    // アクティブなジョブのポーリングを再開
    const activeJobs = getActiveJobs.value
    if (activeJobs.length > 0) {
      // 各ジョブのポーリングを再開
      for (const job of activeJobs) {
        // ジョブタイプに基づいて安全にポーリングを開始
        await startPollingByJobType(job.type, job.jobId)
      }
    }

    isInitialized.value = true
  }

  return {
    initializeJobs,
    isInitialized: readonly(isInitialized),
  }
}
