/**
 * ジョブコンテナコンポーネント関連の型定義
 */

export type JobManagerProps = {
  autoRemoveCompleted?: boolean
  autoRemoveDelay?: number
}

export type JobCompletedEvent = {
  jobId: string
  title: string
  status: string
}
