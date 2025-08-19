import type { JobData } from '~/stores/jobs/types'

/**
 * ジョブ情報のcookie管理
 */
export const useJobCookies = () => {
  const COOKIE_KEY = 'erp-jobs'
  const COOKIE_OPTIONS = {
    maxAge: 60 * 60 * 24 * 7, // 7日間
    httpOnly: false,
    secure: false,
    sameSite: 'lax' as const,
  }

  /**
   * cookieからジョブ情報を取得
   */
  const getJobsFromCookie = (): JobData[] => {
    const jobsCookie = useCookie<JobData[]>(COOKIE_KEY, {
      default: () => [],
      ...COOKIE_OPTIONS,
    })

    return jobsCookie.value || []
  }

  /**
   * cookieにジョブ情報を保存
   */
  const saveJobsToCookie = (jobs: JobData[]) => {
    const jobsCookie = useCookie<JobData[]>(COOKIE_KEY, {
      default: () => [],
      ...COOKIE_OPTIONS,
    })

    // アクティブなジョブのみ保存（完了・失敗したジョブは除外）
    const activeJobs = jobs.filter(
      (job) => job.status === 'PENDING' || job.status === 'PROCESSING'
    )

    jobsCookie.value = activeJobs
  }

  /**
   * cookieからジョブ情報を削除
   */
  const clearJobsCookie = () => {
    const jobsCookie = useCookie<JobData[]>(COOKIE_KEY, {
      default: () => [],
      ...COOKIE_OPTIONS,
    })

    jobsCookie.value = []
  }

  /**
   * 特定のジョブをcookieから削除
   */
  const removeJobFromCookie = (jobId: string) => {
    const jobsCookie = useCookie<JobData[]>(COOKIE_KEY, {
      default: () => [],
      ...COOKIE_OPTIONS,
    })

    jobsCookie.value = jobsCookie.value.filter((job) => job.jobId !== jobId)
  }

  return {
    getJobsFromCookie,
    saveJobsToCookie,
    clearJobsCookie,
    removeJobFromCookie,
  }
}
