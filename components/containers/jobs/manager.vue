<script setup lang="ts">
/**
 * ジョブ管理Containerコンポーネント
 * ジョブの状態管理とアラート表示を行う
 */

interface Props {
  autoRemoveCompleted?: boolean
  autoRemoveDelay?: number
}

const props = withDefaults(defineProps<Props>(), {
  autoRemoveCompleted: true,
  autoRemoveDelay: 5000, // 5秒後に自動削除
})

const jobStore = useJobStore()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// 自動削除のタイマー管理
const autoRemoveTimers = ref<Map<string, NodeJS.Timeout>>(new Map())

/**
 * ジョブが完了した時の処理
 */
const handleJobCompleted = (job: {
  jobId: string
  title: string
  status: string
}) => {
  if (job.status === 'COMPLETED') {
    showSuccess(`${job.title}が完了しました`)
  } else if (job.status === 'FAILED') {
    showError(`${job.title}が失敗しました`)
  }

  // 自動削除の設定
  if (props.autoRemoveCompleted) {
    const timer = setTimeout(() => {
      jobStore.removeJob(job.jobId)
      autoRemoveTimers.value.delete(job.jobId)
    }, props.autoRemoveDelay)

    autoRemoveTimers.value.set(job.jobId, timer)
  }
}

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

  jobStore.removeJob(jobId)
}

// ジョブ状態の変化を監視
watch(
  () => jobStore.getAllJobs,
  (newJobs, oldJobs) => {
    // 新しく完了したジョブを検出
    newJobs.forEach((newJob) => {
      const oldJob = oldJobs?.find((j) => j.jobId === newJob.jobId)
      if (
        oldJob &&
        (oldJob.status === 'PENDING' || oldJob.status === 'PROCESSING') &&
        (newJob.status === 'COMPLETED' || newJob.status === 'FAILED')
      ) {
        handleJobCompleted(newJob)
      }
    })
  },
  { deep: true }
)

// コンポーネントのアンマウント時にタイマーをクリア
onUnmounted(() => {
  autoRemoveTimers.value.forEach((timer) => clearTimeout(timer))
  autoRemoveTimers.value.clear()
})
</script>

<template>
  <div>
    <!-- ジョブアラート表示（スロットで提供） -->
    <slot :jobs="jobStore.getAllJobs" :on-dismiss="handleDismissJob" />
  </div>
</template>
