/**
 * ジョブストア関連の型定義
 */

export type JobStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

export type JobData = {
  jobId: string
  status: JobStatus
  title: string
  errorDetail?: string
  createdAt: string
  updatedAt: string
}

export type JobResult = {
  jobId: string
  status: JobStatus
  errorDetail?: string
  createdAt: string
  updatedAt: string
}

export type JobCountInfo = {
  total: number
  active: number
  completed: number
}
