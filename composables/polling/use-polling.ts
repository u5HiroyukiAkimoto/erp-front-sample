/**
 * 汎用ポーリングcomposable
 * 定期的に指定した関数を実行し、条件が満たされるまで継続する
 */
export const usePolling = () => {
  const intervalId = ref<NodeJS.Timeout | null>(null)
  const isPolling = ref(false)

  /**
   * ポーリングを開始する
   * @param fetchFunction - 実行する関数
   * @param shouldStop - ポーリングを停止する条件を判定する関数
   * @param interval - ポーリング間隔（ミリ秒）
   * @param maxAttempts - 最大試行回数（オプション）
   */
  const startPolling = async <T>(
    fetchFunction: () => Promise<T>,
    // eslint-disable-next-line no-unused-vars
    shouldStop: (result: T) => boolean,
    interval: number = 3000,
    maxAttempts?: number
  ): Promise<T | null> => {
    if (isPolling.value) {
      console.warn('ポーリングは既に実行中です')
      return null
    }

    isPolling.value = true
    let attempts = 0

    return new Promise((resolve, reject) => {
      const poll = async () => {
        try {
          attempts++
          const result = await fetchFunction()

          if (shouldStop(result)) {
            stopPolling()
            resolve(result)
            return
          }

          if (maxAttempts && attempts >= maxAttempts) {
            stopPolling()
            reject(new Error(`最大試行回数（${maxAttempts}回）に達しました`))
            return
          }

          intervalId.value = setTimeout(poll, interval)
        } catch (error) {
          stopPolling()
          reject(error)
        }
      }

      poll()
    })
  }

  /**
   * ポーリングを停止する
   */
  const stopPolling = () => {
    if (intervalId.value) {
      clearTimeout(intervalId.value)
      intervalId.value = null
    }
    isPolling.value = false
  }

  // コンポーネントのアンマウント時にポーリングを停止
  onUnmounted(() => {
    stopPolling()
  })

  return {
    isPolling: readonly(isPolling),
    startPolling,
    stopPolling,
  }
}
