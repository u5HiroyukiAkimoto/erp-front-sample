<!--
 * ジョブ復元管理コンポーネント
 * アプリケーション起動時にcookieからジョブを復元し、ポーリングを再開する
-->
<script setup lang="ts">
const jobStore = useJobStore()
const { restoreJobsFromCookie, getActiveJobs } = jobStore
const isInitialized = ref(false)

/**
 * ジョブを復元してポーリングを再開する
 */
const initializeJobs = async () => {
  if (isInitialized.value) return

  try {
    // cookieからジョブを復元
    restoreJobsFromCookie()

    // アクティブなジョブのポーリングを再開
    const activeJobs = getActiveJobs
    if (activeJobs.length > 0) {
      // 各ジョブのポーリングを再開
      for (const job of activeJobs) {
        // ジョブのタイトルから種類を判定してポーリングを開始
        if (job.title.includes('在庫CSV')) {
          const { startInventoryJobPolling } = useInventoryCsvPolling()
          await nextTick() // DOM更新を待つ
          startInventoryJobPolling(job.jobId)
        }
        // 他のジョブタイプが追加された場合はここに条件を追加
      }
    }

    isInitialized.value = true
  } catch (error) {
    console.error('ジョブ復元中にエラーが発生しました:', error)
  }
}

// マウント時に初期化
onMounted(() => {
  // 少し遅延させて確実に初期化を行う
  setTimeout(initializeJobs, 500)
})
</script>

<template>
  <!-- このコンポーネントは見た目を持たない -->
  <div />
</template>
