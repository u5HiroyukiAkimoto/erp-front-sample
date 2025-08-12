<script setup lang="ts">
type ReceivedAmountsSummary = {
  totalReceivedAmount: number // 総受領済み金額
  advancePayment: number // 着手金
  wipReceivedAmount: number // 未成受入相当額の合計
  detailedBreakdown: Array<{
    id: string
    creditDate: string
    supplierName: string
    totalAmount: number
    advanceAmount: number
    wipReceivedWithTax: number
    wipReceivedPreTax: number
    isAdvancePayment: boolean
  }>
}

type Props = {
  summary: ReceivedAmountsSummary
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

// 日付のフォーマット
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })
}
</script>

<template>
  <div>
    <!-- ヘッダー -->
    <h3 class="text-lg font-semibold mb-3 flex items-center gap-2">
      <v-icon icon="mdi-cash-multiple" color="success" size="20" />
      未成受入金受領済み
    </h3>

    <div class="border rounded">
      <!-- ローディング時の表示 -->
      <div v-if="loading" class="p-8 text-center">
        <v-progress-circular indeterminate color="primary" />
        <p class="mt-2 text-gray-600">データを読み込み中...</p>
      </div>

      <template v-else>
        <!-- サマリー表示 -->
        <div class="bg-blue-50 p-4 rounded-t border-b">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- 総受領済み金額 -->
            <div class="text-center">
              <div class="text-sm text-gray-600 mb-1">総受領済み金額</div>
              <div class="text-2xl font-bold text-blue-800">
                {{ summary.totalReceivedAmount.toLocaleString() }}円
              </div>
            </div>

            <!-- 着手金 -->
            <div class="text-center">
              <div class="text-sm text-gray-600 mb-1">着手金</div>
              <div class="text-xl font-semibold text-green-700">
                {{ summary.advancePayment.toLocaleString() }}円
              </div>
            </div>

            <!-- 未成受入相当額 -->
            <div class="text-center">
              <div class="text-sm text-gray-600 mb-1">未成受入相当額</div>
              <div class="text-xl font-semibold text-orange-700">
                {{ summary.wipReceivedAmount.toLocaleString() }}円
              </div>
            </div>
          </div>
        </div>

        <!-- 詳細内訳 -->
        <div v-if="summary.detailedBreakdown.length > 0" class="p-4">
          <h4 class="text-md font-semibold mb-3 text-gray-700">内訳詳細</h4>

          <div class="mb-3 bg-gray-100 px-2 pt-1 rounded">
            <v-row dense>
              <v-col cols="2">入金日</v-col>
              <v-col cols="2">取引先</v-col>
              <v-col cols="2">総入金額</v-col>
              <v-col cols="2">着手金</v-col>
              <v-col cols="2">未成受入相当額</v-col>
              <v-col cols="2">区分</v-col>
            </v-row>
            <v-divider class="mt-2" />
          </div>

          <div
            v-for="(detail, index) in summary.detailedBreakdown"
            :key="`received-${detail.id}`"
            class="mb-3"
          >
            <v-row align="center" dense>
              <!-- 入金日 -->
              <v-col cols="2">
                <div
                  class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                >
                  <v-icon icon="mdi-calendar" color="blue-grey" size="14" />
                  {{ formatDate(detail.creditDate) }}
                </div>
              </v-col>

              <!-- 取引先 -->
              <v-col cols="2">
                <div
                  class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                >
                  <v-icon icon="mdi-domain" color="blue" size="14" />
                  {{ detail.supplierName }}
                </div>
              </v-col>

              <!-- 総入金額 -->
              <v-col cols="2">
                <div class="p-2 bg-gray-50 rounded text-sm text-right">
                  {{ detail.totalAmount.toLocaleString() }}円
                </div>
              </v-col>

              <!-- 着手金 -->
              <v-col cols="2">
                <div
                  class="p-2 rounded text-sm text-right"
                  :class="
                    detail.advanceAmount > 0
                      ? 'bg-green-50 text-green-800 font-semibold'
                      : 'bg-gray-50'
                  "
                >
                  {{ detail.advanceAmount.toLocaleString() }}円
                </div>
              </v-col>

              <!-- 未成受入相当額 -->
              <v-col cols="2">
                <div
                  class="p-2 rounded text-sm text-right"
                  :class="
                    detail.wipReceivedWithTax > 0
                      ? 'bg-orange-50 text-orange-800 font-semibold'
                      : 'bg-gray-50'
                  "
                >
                  {{ detail.wipReceivedWithTax.toLocaleString() }}円
                </div>
              </v-col>

              <!-- 区分 -->
              <v-col cols="2">
                <div
                  class="p-2 rounded text-sm flex items-center gap-1"
                  :class="
                    detail.isAdvancePayment
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  "
                >
                  <v-icon
                    :icon="
                      detail.isAdvancePayment
                        ? 'mdi-rocket-launch'
                        : 'mdi-progress-helper'
                    "
                    :color="detail.isAdvancePayment ? 'green' : 'blue'"
                    size="14"
                  />
                  {{ detail.isAdvancePayment ? '着手金' : '中間金' }}
                </div>
              </v-col>
            </v-row>
            <v-divider
              v-if="index < summary.detailedBreakdown.length - 1"
              class="my-3"
            />
          </div>
        </div>

        <!-- データがない場合の表示 -->
        <div
          v-if="summary.detailedBreakdown.length === 0 && !loading"
          class="p-8 text-center text-gray-500"
        >
          <v-icon
            icon="mdi-cash-off"
            size="48"
            color="grey-lighten-1"
            class="mb-2"
          />
          <p>入金データがありません</p>
        </div>
      </template>
    </div>
  </div>
</template>
