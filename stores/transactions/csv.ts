// stores/transactions/csv.ts
import type { TransactionCsvItem } from '@/stores/transactions/types/csv'

export const useTransactionsCsvStore = defineStore('transactionsCsv', () => {
  const items = ref<TransactionCsvItem[]>([])

  // 外から呼び出してデータを置き換えるメソッド
  const setItems = (newItems: TransactionCsvItem[]) => {
    items.value = newItems
  }

  return { items, setItems }
})
