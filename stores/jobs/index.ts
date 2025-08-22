import type {
  JobData,
  JobResult,
  JobStatus,
  JobCountInfo,
  JobType,
} from './types'
import dayjs from 'dayjs'

/**
 * ジョブ管理store
 * 複数の非同期ジョブのステータスを管理する
 */
export const useJobStore = defineStore('job', () => {
  const jobs = ref<Map<string, JobData>>(new Map())

  // グローバルポーリング管理
  const activePollings = ref<Map<string, number>>(new Map())

  // Cookie管理
  const { saveJobsToCookie, removeJobFromCookie, getJobsFromCookie } =
    useJobCookies()

  /**
   * cookieからジョブを復元する
   */
  const restoreJobsFromCookie = () => {
    const savedJobs = getJobsFromCookie()
    savedJobs.forEach((job) => {
      jobs.value.set(job.jobId, job)
    })
  }

  /**
   * グローバルポーリングを開始する
   */
  const startGlobalPolling = (
    jobId: string,
    pollFunction: () => Promise<void>,
    interval: number = 10000
  ) => {
    // 既に実行中の場合は停止
    stopGlobalPolling(jobId)

    const poll = async () => {
      try {
        await pollFunction()

        // ジョブがまだアクティブな場合は継続
        const job = getJob(jobId)
        if (job && (job.status === 'PENDING' || job.status === 'PROCESSING')) {
          const timeoutId = window.setTimeout(
            poll,
            interval
          ) as unknown as number
          activePollings.value.set(jobId, timeoutId)
        } else {
          // 完了または失敗の場合は停止
          stopGlobalPolling(jobId)
        }
      } catch (error) {
        console.error(`ポーリングエラー (JobID: ${jobId}):`, error)
        stopGlobalPolling(jobId)
      }
    }

    poll()
  }

  /**
   * グローバルポーリングを停止する
   */
  const stopGlobalPolling = (jobId: string) => {
    const timeoutId = activePollings.value.get(jobId)
    if (timeoutId === undefined) return
    window.clearTimeout(timeoutId)
    activePollings.value.delete(jobId)
  }

  /**
   * 全てのグローバルポーリングを停止する
   */
  const stopAllGlobalPolling = () => {
    activePollings.value.forEach((timeoutId) => window.clearTimeout(timeoutId))
    activePollings.value.clear()
  }

  /**
   * ジョブを追加する
   */
  const addJob = (jobId: string, title: string, type: JobType) => {
    const now = dayjs().toISOString()
    const jobData = {
      jobId,
      status: 'PENDING' as JobStatus,
      type,
      title,
      createdAt: now,
      updatedAt: now,
    }
    jobs.value.set(jobId, jobData)

    // cookieに保存
    saveJobsToCookie(Array.from(jobs.value.values()))
  }

  /**
   * ジョブのステータスを更新する
   */
  const updateJobStatus = (jobResult: JobResult) => {
    const existingJob = jobs.value.get(jobResult.jobId)
    if (existingJob) {
      const updatedJob = {
        ...existingJob,
        status: jobResult.status,
        errorDetail: jobResult.errorDetail,
        updatedAt: jobResult.updatedAt,
      }

      jobs.value.set(jobResult.jobId, updatedJob)

      // cookieに保存
      saveJobsToCookie(Array.from(jobs.value.values()))
    }
  }

  /**
   * ジョブを削除する
   */
  const removeJob = (jobId: string) => {
    jobs.value.delete(jobId)
    removeJobFromCookie(jobId)
  }

  /**
   * 全てのジョブを取得する
   */
  const getAllJobs = computed(() => Array.from(jobs.value.values()))

  /**
   * 実行中のジョブを取得する
   */
  const getActiveJobs = computed(() =>
    getAllJobs.value.filter(
      (job) => job.status === 'PENDING' || job.status === 'PROCESSING'
    )
  )

  /**
   * 完了したジョブを取得する
   */
  const getCompletedJobs = computed(() =>
    getAllJobs.value.filter(
      (job) => job.status === 'COMPLETED' || job.status === 'FAILED'
    )
  )

  /**
   * 特定のジョブを取得する
   */
  const getJob = (jobId: string) => {
    return jobs.value.get(jobId)
  }

  /**
   * ジョブの数を取得する
   */
  const getJobCount = computed(
    (): JobCountInfo => ({
      total: getAllJobs.value.length,
      active: getActiveJobs.value.length,
      completed: getCompletedJobs.value.length,
    })
  )

  /**
   * 完了したジョブを一括削除する
   */
  const clearCompletedJobs = () => {
    getCompletedJobs.value.forEach((job) => {
      jobs.value.delete(job.jobId)
    })
  }

  return {
    jobs: readonly(jobs),
    addJob,
    updateJobStatus,
    removeJob,
    getAllJobs,
    getActiveJobs,
    getCompletedJobs,
    getJob,
    getJobCount,
    clearCompletedJobs,
    startGlobalPolling,
    stopGlobalPolling,
    stopAllGlobalPolling,
    restoreJobsFromCookie,
  }
})
