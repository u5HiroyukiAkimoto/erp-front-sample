export type JobStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

export interface JobData {
  jobId: string
  status: JobStatus
  title: string
  errorDetail?: string
  createdAt: string
  updatedAt: string
}

export interface JobResult {
  jobId: string
  status: JobStatus
  errorDetail?: string
  createdAt: string
  updatedAt: string
}

/**
 * ジョブ管理store
 * 複数の非同期ジョブのステータスを管理する
 */
export const useJobStore = defineStore('job', () => {
  const jobs = ref<Map<string, JobData>>(new Map())

  /**
   * ジョブを追加する
   */
  const addJob = (
    jobId: string,
    title: string,
    status: JobStatus = 'PENDING'
  ) => {
    const now = new Date().toISOString()
    jobs.value.set(jobId, {
      jobId,
      status,
      title,
      createdAt: now,
      updatedAt: now,
    })
  }

  /**
   * ジョブのステータスを更新する
   */
  const updateJobStatus = (jobResult: JobResult) => {
    const existingJob = jobs.value.get(jobResult.jobId)
    if (existingJob) {
      jobs.value.set(jobResult.jobId, {
        ...existingJob,
        status: jobResult.status,
        errorDetail: jobResult.errorDetail,
        updatedAt: jobResult.updatedAt,
      })
    }
  }

  /**
   * ジョブを削除する
   */
  const removeJob = (jobId: string) => {
    jobs.value.delete(jobId)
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
  const getJobCount = computed(() => ({
    total: getAllJobs.value.length,
    active: getActiveJobs.value.length,
    completed: getCompletedJobs.value.length,
  }))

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
  }
})
