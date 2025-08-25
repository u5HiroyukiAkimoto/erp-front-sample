/**
 * ジョブ管理プラグイン
 * アプリケーション終了時にグローバルポーリングをクリーンアップする
 */
export default defineNuxtPlugin(() => {
  const jobStore = useJobStore()

  // ページのアンロード時にポーリングを停止
  if (import.meta.client) {
    window.addEventListener('beforeunload', () => {
      jobStore.stopAllGlobalPolling()
    })
  }
})
