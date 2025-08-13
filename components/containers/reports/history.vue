<script setup lang="ts">
import dayjs from 'dayjs'
import type {
  TransactionHistoryItem,
  TransactionHistoryParams,
} from '~/components/containers/reports/types/history'
import type {
  GetCreditApiResponse,
  GetDebitApiResponse,
} from '~/stores/transactions/types/api'

const route = useRoute()
const orderId = route.params.order_id as string

const { get } = useAuthenticatedFetch()
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

// 状態管理
const loading = ref(false)
const error = ref<string | null>(null)
const transactionHistory = ref<TransactionHistoryItem[]>([])
const expansionModel = ref<string[]>([])

// 合計計算
const creditTotal = computed(() => {
  return transactionHistory.value
    .filter((item) => item.type === '入金')
    .reduce((sum, item) => sum + item.amountPreTax, 0)
})

const debitTotal = computed(() => {
  return transactionHistory.value
    .filter((item) => item.type === '出金')
    .reduce((sum, item) => sum + item.amountPreTax, 0)
})

// データ取得
const fetchTransactionHistory = async () => {
  if (!orderId) return

  loading.value = true
  error.value = null

  try {
    const params: TransactionHistoryParams = {
      'order-ids': [orderId],
    }

    const [creditsResponse, debitsResponse] = await Promise.all([
      get<GetCreditApiResponse[]>('/v1/credits', { params }),
      get<GetDebitApiResponse[]>('/v1/debits', { params }),
    ])

    // データを統合してテーブル表示用に変換
    const combinedData: TransactionHistoryItem[] = [
      ...creditsResponse.map(
        (credit): TransactionHistoryItem => ({
          id: credit.id,
          type: '入金',
          supplierName: credit.supplier_name,
          amountPreTax: credit.amount_pre_tax,
          categoryName: credit.category_name,
          recordingDate: credit.recording_date,
          month: dayjs(credit.recording_date).format('YYYY/MM'),
        })
      ),
      ...debitsResponse.map(
        (debit): TransactionHistoryItem => ({
          id: debit.id,
          type: '出金',
          supplierName: debit.supplier_name,
          amountPreTax: debit.amount_pre_tax,
          categoryName: debit.category_name,
          recordingDate: debit.recording_date,
          month: dayjs(debit.recording_date).format('YYYY/MM'),
        })
      ),
    ]

    // 日付順でソート（新しい順）
    combinedData.sort(
      (a, b) =>
        dayjs(b.recordingDate).valueOf() - dayjs(a.recordingDate).valueOf()
    )

    transactionHistory.value = combinedData
  } catch (err) {
    console.error('入出金履歴の取得に失敗:', err)
    error.value = '入出金履歴の取得に失敗しました'
    showError('入出金履歴の取得に失敗しました', 5000)
  } finally {
    loading.value = false
  }
}

// アコーディオンが開かれた時にデータを取得
const onExpansionChange = (value: unknown) => {
  // 値を配列に正規化
  let valueArray: string[] = []
  if (typeof value === 'string') {
    valueArray = [value]
  } else if (Array.isArray(value)) {
    valueArray = value as string[]
  }

  if (
    valueArray.includes('transactions-history') &&
    transactionHistory.value.length === 0
  ) {
    fetchTransactionHistory()
  }
}
</script>

<template>
  <UiReportsTransactionsHistory
    v-model:expansion-model="expansionModel"
    :loading="loading"
    :error="error"
    :transaction-history="transactionHistory"
    :credit-total="creditTotal"
    :debit-total="debitTotal"
    @expansion-change="onExpansionChange"
  />
</template>
