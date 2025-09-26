/**
 * ジョブストア関連の型定義
 */

export type JobStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

export type JobType =
  | 'INVENTORY_CSV'
  | 'CREDIT_CSV'
  | 'DEBIT_CSV'
  | 'ORDER_CSV'
  | 'OTHER'

export type JobData = {
  jobId: string
  status: JobStatus
  type: JobType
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
