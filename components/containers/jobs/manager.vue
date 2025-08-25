<script setup lang="ts">
import type { JobManagerProps } from './types'

/**
 * ジョブ管理Containerコンポーネント
 * ジョブの状態管理とアラート表示を行う
 */

const props = withDefaults(defineProps<JobManagerProps>(), {
  autoRemoveCompleted: true,
  autoRemoveDelay: 5000, // 5秒後に自動削除
})

const jobStore = useJobStore()
const { removeJob } = jobStore
const { getAllJobs } = storeToRefs(jobStore)
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// 自動削除のタイマー管理（ブラウザでは setTimeout は number を返す）
const autoRemoveTimers = ref<Map<string, number>>(new Map())

// 以前に処理したジョブIDを記録（重複処理を防ぐため）
const processedJobIds = ref<Set<string>>(new Set())

/**
 * ジョブが完了した時の処理
 */
const handleJobCompleted = (jobId: string, status: string, title: string) => {
  // 既に処理済みの場合はスキップ
  if (processedJobIds.value.has(jobId)) return

  if (status === 'COMPLETED') {
    showSuccess(`${title}が完了しました`)
  } else if (status === 'FAILED') {
    showError(`${title}が失敗しました`)
  }

  // 処理済みとしてマーク
  processedJobIds.value.add(jobId)

  // 自動削除の設定
  // 失敗(Failed)は自動削除しない
  if (props.autoRemoveCompleted && status === 'COMPLETED') {
    const timer = window.setTimeout(() => {
      removeJob(jobId)
      autoRemoveTimers.value.delete(jobId)
      processedJobIds.value.delete(jobId) // 削除時に処理済みマークも削除
    }, props.autoRemoveDelay)

    autoRemoveTimers.value.set(jobId, timer)
  }
}

// ジョブの状態変化を監視
watch(
  () => getAllJobs.value,
  (newJobs, oldJobs) => {
    // 新しく完了したジョブを検出
    newJobs.forEach((job) => {
      if (job.status === 'COMPLETED' || job.status === 'FAILED') {
        // 以前の状態と比較して、新しく完了したジョブかチェック
        const oldJob = oldJobs?.find((old) => old.jobId === job.jobId)
        const wasActive =
          oldJob &&
          (oldJob.status === 'PENDING' || oldJob.status === 'PROCESSING')

        if (wasActive) {
          handleJobCompleted(job.jobId, job.status, job.title)
        }
      }
    })
  },
  { deep: true }
)

// コンポーネントのアンマウント時にタイマーをクリア
onUnmounted(() => {
  autoRemoveTimers.value.forEach((timer) => window.clearTimeout(timer))
  autoRemoveTimers.value.clear()
  processedJobIds.value.clear()
})

/**
 * ジョブを手動で削除
 */
const handleDismissJob = (jobId: string) => {
  // 自動削除タイマーをクリア
  const timer = autoRemoveTimers.value.get(jobId)
  if (timer !== undefined) {
    window.clearTimeout(timer)
    autoRemoveTimers.value.delete(jobId)
  }

  // 手動削除時も処理済みマークをクリア
  processedJobIds.value.delete(jobId)

  removeJob(jobId)
}
</script>

<template>
  <UiJobsAlert :jobs="getAllJobs" @dismiss="handleDismissJob" />
</template>
