import type { JobStatus } from '~/stores/jobs/types'

/**
 * ジョブステータスに関するユーティリティ
 */
export const useJobStatusUtils = () => {
  /**
   * ステータスに対応するアイコンを取得
   */
  const getStatusIcon = (status: JobStatus): string => {
    switch (status) {
      case 'PENDING':
        return 'mdi-clock-outline'
      case 'PROCESSING':
        return 'mdi-loading'
      case 'COMPLETED':
        return 'mdi-check-circle'
      case 'FAILED':
        return 'mdi-alert-circle'
      default:
        return 'mdi-help-circle'
    }
  }

  /**
   * ステータスに対応する色を取得
   */
  const getStatusColor = (status: JobStatus): string => {
    switch (status) {
      case 'PENDING':
        return 'grey'
      case 'PROCESSING':
        return 'blue'
      case 'COMPLETED':
        return 'green'
      case 'FAILED':
        return 'red'
      default:
        return 'grey'
    }
  }

  /**
   * ステータスに対応するテキストを取得
   */
  const getStatusText = (status: JobStatus): string => {
    switch (status) {
      case 'PENDING':
        return '待機中'
      case 'PROCESSING':
        return '処理中'
      case 'COMPLETED':
        return '完了'
      case 'FAILED':
        return '失敗'
      default:
        return '不明'
    }
  }

  /**
   * ステータスがアクティブかどうかを判定
   */
  const isActiveStatus = (status: JobStatus): boolean => {
    return status === 'PENDING' || status === 'PROCESSING'
  }

  /**
   * ステータスが完了状態かどうかを判定
   */
  const isCompletedStatus = (status: JobStatus): boolean => {
    return status === 'COMPLETED' || status === 'FAILED'
  }

  return {
    getStatusIcon,
    getStatusColor,
    getStatusText,
    isActiveStatus,
    isCompletedStatus,
  }
}
