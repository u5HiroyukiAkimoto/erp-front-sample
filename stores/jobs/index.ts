import type { JobData, JobResult, JobStatus, JobCountInfo } from './types'
import dayjs from 'dayjs'

/**
 * ジョブ管理store
 * 複数の非同期ジョブのステータスを管理する
 */
export const useJobStore = defineStore('job', () => {
  const jobs = ref<Map<string, JobData>>(new Map())

  // ジョブ完了時のコールバック関数を管理
  const completionCallbacks = ref<Array<(job: JobData) => void>>([])

  // グローバルポーリング管理
  const activePollings = ref<Map<string, NodeJS.Timeout>>(new Map())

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
    interval: number = 3000
  ) => {
    // 既に実行中の場合は停止
    stopGlobalPolling(jobId)

    const poll = async () => {
      try {
        await pollFunction()

        // ジョブがまだアクティブな場合は継続
        const job = getJob(jobId)
        if (job && (job.status === 'PENDING' || job.status === 'PROCESSING')) {
          const timeoutId = setTimeout(poll, interval)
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
    if (timeoutId) {
      clearTimeout(timeoutId)
      activePollings.value.delete(jobId)
    }
  }

  /**
   * 全てのグローバルポーリングを停止する
   */
  const stopAllGlobalPolling = () => {
    activePollings.value.forEach((timeoutId) => clearTimeout(timeoutId))
    activePollings.value.clear()
  }

  /**
   * ジョブ完了コールバックを登録
   */
  const onJobCompleted = (callback: (job: JobData) => void) => {
    completionCallbacks.value.push(callback)
  }

  /**
   * ジョブ完了コールバックを削除
   */
  const offJobCompleted = (callback: (job: JobData) => void) => {
    const index = completionCallbacks.value.indexOf(callback)
    if (index > -1) {
      completionCallbacks.value.splice(index, 1)
    }
  }

  /**
   * ジョブを追加する
   */
  const addJob = (
    jobId: string,
    title: string,
    status: JobStatus = 'PENDING'
  ) => {
    const now = dayjs().toISOString()
    const jobData = {
      jobId,
      status,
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
      const wasActive =
        existingJob.status === 'PENDING' || existingJob.status === 'PROCESSING'
      const updatedJob = {
        ...existingJob,
        status: jobResult.status,
        errorDetail: jobResult.errorDetail,
        updatedAt: jobResult.updatedAt,
      }

      jobs.value.set(jobResult.jobId, updatedJob)

      // cookieに保存
      saveJobsToCookie(Array.from(jobs.value.values()))

      // 実行中から完了状態に変わった場合、コールバックを実行
      if (
        wasActive &&
        (jobResult.status === 'COMPLETED' || jobResult.status === 'FAILED')
      ) {
        completionCallbacks.value.forEach((callback) => callback(updatedJob))
      }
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
    onJobCompleted,
    offJobCompleted,
    startGlobalPolling,
    stopGlobalPolling,
    stopAllGlobalPolling,
    restoreJobsFromCookie,
  }
})
