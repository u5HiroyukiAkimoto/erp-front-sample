/**
 * ポーリング関連の型定義
 */

export type JobStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

export type JobResult = {
  jobId: string
  status: JobStatus
  errorDetail?: string
  createdAt: string
  updatedAt: string
}
