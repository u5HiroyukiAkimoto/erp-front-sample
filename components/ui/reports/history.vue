<script setup lang="ts">
import type { TransactionHistoryItem } from '~/components/containers/reports/types/history'

interface Props {
  loading: boolean
  error: string | null
  transactionHistory: TransactionHistoryItem[]
  creditTotal: number
  debitTotal: number
}

interface Emits {
  expansionChange: [value: unknown]
}

defineProps<Props>()
const emit = defineEmits<Emits>()

// モデルを定義
const expansionModel = defineModel<string[]>('expansionModel', {
  default: () => [],
})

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

// アコーディオンの開閉イベント
const onExpansionChange = (value: unknown) => {
  emit('expansionChange', value)
}
</script>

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
                <span>{{ creditTotal.toLocaleString() }}円</span>
              </div>
              <div>
                <span class="font-semibold text-red-600">出金合計: </span>
                <span>{{ debitTotal.toLocaleString() }}円</span>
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
                {{ item.amountPreTax.toLocaleString() }}円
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
