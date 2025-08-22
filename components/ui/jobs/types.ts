/**
 * ジョブUIコンポーネント関連の型定義
 */

import type { JobData } from '~/stores/jobs/types'

export type JobAlertProps = {
  jobs: JobData[]
  maxVisible?: number
}
