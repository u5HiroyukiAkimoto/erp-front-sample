<template>
  <v-expansion-panels
    v-model="expansionModel"
    @update:model-value="onExpansionChange"
  >
    <v-expansion-panel value="transactions-history">
      <v-expansion-panel-title>
        <div class="flex items-center gap-2">
          <v-icon icon="mdi-history" color="primary-dark" size="20" />
          <span class="text-lg font-semibold">入出金履歴</span>
        </div>
      </v-expansion-panel-title>
      <v-expansion-panel-text>
        <div v-if="loading" class="py-4">
          <div class="flex justify-center">
            <v-progress-circular
              :size="50"
              color="primary-dark"
              indeterminate
            />
          </div>
        </div>
        <div v-else-if="error" class="py-4">
          <v-alert type="error" variant="tonal">
            {{ error }}
          </v-alert>
        </div>
        <div v-else-if="transactionHistory.length === 0" class="py-4">
          <v-alert type="info" variant="tonal">
            入出金履歴データがありません
          </v-alert>
        </div>
        <div v-else>
          <!-- 合計表示 -->
          <div class="mb-4 p-4 bg-gray-50 rounded">
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span class="font-semibold text-green-600">入金合計: </span>
                <span>{{ formatAmount(creditTotal) }}円</span>
              </div>
              <div>
                <span class="font-semibold text-red-600">出金合計: </span>
                <span>{{ formatAmount(debitTotal) }}円</span>
              </div>
            </div>
          </div>

          <!-- テーブル -->
          <v-data-table
            :headers="headers"
            :items="transactionHistory"
            :items-per-page="10"
            class="elevation-1"
            density="comfortable"
          >
            <template #[`item.type`]="{ item }">
              <v-chip
                :color="item.type === '入金' ? 'success' : 'error'"
                variant="tonal"
                size="small"
              >
                {{ item.type }}
              </v-chip>
            </template>

            <template #[`item.amountPreTax`]="{ item }">
              <span class="font-mono">
                {{ formatAmount(item.amountPreTax) }}円
              </span>
            </template>

            <template #[`item.month`]="{ item }">
              <span class="text-sm">{{ item.month }}</span>
            </template>
          </v-data-table>
        </div>
      </v-expansion-panel-text>
    </v-expansion-panel>
  </v-expansion-panels>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import type {
  TransactionHistoryItem,
  TransactionHistoryParams,
} from '~/components/containers/reports/types/transactions-history'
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

// テーブルヘッダー
const headers = [
  { title: '種別', key: 'type', sortable: true, width: '100px' },
  { title: '取引先名', key: 'supplierName', sortable: true },
  {
    title: '金額（税別）',
    key: 'amountPreTax',
    sortable: true,
    width: '150px',
  },
  { title: '区分', key: 'categoryName', sortable: true },
  { title: '該当月', key: 'month', sortable: true, width: '120px' },
]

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
          month: dayjs(credit.recording_date).format('YYYY-MM'),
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
          month: dayjs(debit.recording_date).format('YYYY-MM'),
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

// 金額フォーマット
const formatAmount = (amount: number): string => {
  return amount.toLocaleString('ja-JP')
}

// アコーディオンが開かれた時にデータを取得
const onExpansionChange = (value: unknown) => {
  console.log('Expansion change:', value)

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
    console.log('Fetching transaction history...')
    fetchTransactionHistory()
  }
}

// アコーディオンの開閉状態を監視
const expansionModel = ref<string[]>([])
// watch(expansionModel, onExpansionChange)
</script>

<style scoped>
/* 必要に応じてスタイルを追加 */
</style>
