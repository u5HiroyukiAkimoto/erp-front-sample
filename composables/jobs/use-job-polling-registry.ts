import type { JobType } from '~/stores/jobs/types'

/**
 * ジョブタイプ別のポーリング関数を管理するcomposable
 */
export const useJobPollingRegistry = () => {
  /**
   * ジョブタイプに応じてポーリングを開始する
   */
  const startPollingByJobType = async (jobType: JobType, jobId: string) => {
    switch (jobType) {
      case 'INVENTORY_CSV': {
        const { startInventoryJobPolling } = useInventoryCsvPolling()
        await nextTick()
        startInventoryJobPolling(jobId)
        break
      }

      case 'CREDIT_CSV': {
        const { startCreditJobPolling } = useCreditCsvPolling()
        await nextTick()
        startCreditJobPolling(jobId)
        break
      }

      case 'DEBIT_CSV': {
        const { startDebitJobPolling } = useDebitCsvPolling()
        await nextTick()
        startDebitJobPolling(jobId)
        break
      }

      // 他のジョブタイプが追加された場合はここに追加
      case 'OTHER':
      default:
        console.warn(`未対応のジョブタイプです: ${jobType}`)
        break
    }
  }

  return {
    startPollingByJobType,
  }
}
