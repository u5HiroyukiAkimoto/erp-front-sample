<script setup lang="ts">
import type { JobManagerProps, JobCompletedEvent } from './types'

/**
 * ジョブ管理Containerコンポーネント
 * ジョブの状態管理とアラート表示を行う
 */

const props = withDefaults(defineProps<JobManagerProps>(), {
  autoRemoveCompleted: true,
  autoRemoveDelay: 5000, // 5秒後に自動削除
})

const jobStore = useJobStore()
const { removeJob, onJobCompleted, offJobCompleted } = jobStore
const { getAllJobs } = storeToRefs(jobStore)
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// 自動削除のタイマー管理
const autoRemoveTimers = ref<Map<string, NodeJS.Timeout>>(new Map())

/**
 * ジョブが完了した時の処理
 */
const handleJobCompleted = (job: JobCompletedEvent) => {
  if (job.status === 'COMPLETED') {
    showSuccess(`${job.title}が完了しました`)
  } else if (job.status === 'FAILED') {
    showError(`${job.title}が失敗しました`)
  }

  // 自動削除の設定
  if (props.autoRemoveCompleted) {
    const timer = setTimeout(() => {
      removeJob(job.jobId)
      autoRemoveTimers.value.delete(job.jobId)
    }, props.autoRemoveDelay)

    autoRemoveTimers.value.set(job.jobId, timer)
  }
}

// ジョブ完了イベントをリッスン
onMounted(() => {
  onJobCompleted(handleJobCompleted)
})

// コンポーネントのアンマウント時にイベントリスナーとタイマーをクリア
onUnmounted(() => {
  offJobCompleted(handleJobCompleted)
  autoRemoveTimers.value.forEach((timer) => clearTimeout(timer))
  autoRemoveTimers.value.clear()
})

/**
 * ジョブを手動で削除
 */
const handleDismissJob = (jobId: string) => {
  // 自動削除タイマーをクリア
  const timer = autoRemoveTimers.value.get(jobId)
  if (timer) {
    clearTimeout(timer)
    autoRemoveTimers.value.delete(jobId)
  }

  removeJob(jobId)
}
</script>

<template>
  <UiJobsAlert :jobs="getAllJobs" @dismiss="handleDismissJob" />
</template>
