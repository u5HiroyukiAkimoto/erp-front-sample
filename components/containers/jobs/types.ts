/**
 * ジョブコンテナコンポーネント関連の型定義
 */
import type { JobStatus } from '~/stores/jobs/types'

export type JobManagerProps = {
  autoRemoveCompleted?: boolean
  autoRemoveDelay?: number
}

export type JobCompletedEvent = {
  jobId: string
  title: string
  status: JobStatus
  errorDetail?: string
}
