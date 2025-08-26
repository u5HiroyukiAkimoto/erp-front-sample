<script setup lang="ts">
import dayjs from 'dayjs'
import type { StockAllocationSummary } from '@/components/containers/reports/edit/types/stock-allocation'

type Props = {
  summary: StockAllocationSummary
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

const { formatInventoryCategoryType } = useTableInventoryFormatters()

// 日付のフォーマット（年月のみ）
const formatYearMonth = (dateString: string) =>
  dayjs(dateString).format('YYYY年MM月')
</script>

<template>
  <h3 class="text-lg font-semibold mb-3 flex items-center gap-2">
    <v-icon icon="mdi-package-variant" color="orange" size="20" />
    当月分の在庫引き充て処理（材料費）-
    {{ formatYearMonth(summary.processedMonth) }}
  </h3>

  <div class="border rounded">
    <!-- ローディング時の表示 -->
    <div v-if="loading" class="p-8 text-center">
      <v-progress-circular indeterminate color="primary" />
      <p class="mt-2 text-gray-600">データを読み込み中...</p>
    </div>

    <template v-else>
      <!-- サマリー表示 -->
      <div class="bg-orange-50 p-4 rounded-t border-b">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- 総額（税抜き） -->
          <div class="text-center">
            <div class="text-sm text-gray-600 mb-1">総額（税抜き）</div>
            <div class="text-2xl font-bold text-orange-800">
              {{ summary.totalAmount.toLocaleString() }}円
            </div>
          </div>

          <!-- 処理件数 -->
          <div class="text-center">
            <div class="text-sm text-gray-600 mb-1">処理件数</div>
            <div class="text-xl font-semibold text-orange-700">
              {{ summary.totalCount }}件
            </div>
          </div>
        </div>
      </div>

      <!-- 詳細内訳 -->
      <div v-if="summary.items.length > 0" class="p-4">
        <v-expansion-panels variant="accordion">
          <v-expansion-panel elevation="0">
            <v-expansion-panel-title class="hover:bg-gray-50 rounded">
              <div
                class="flex items-center gap-2 text-md font-semibold text-gray-700"
              >
                <v-icon icon="mdi-table-large" color="blue-grey" size="16" />
                内訳詳細 ({{ summary.items.length }}件)
              </div>
            </v-expansion-panel-title>
            <v-expansion-panel-text>
              <div class="mb-3 bg-gray-100 px-2 pt-1 rounded">
                <v-row dense>
                  <v-col cols="4">カテゴリー</v-col>
                  <v-col cols="4">金額（税抜き）</v-col>
                  <v-col cols="4">備考</v-col>
                </v-row>
                <v-divider class="mt-2" />
              </div>

              <div
                v-for="(item, index) in summary.items"
                :key="`stock-${item.id}`"
                class="mb-3"
              >
                <v-row align="center" dense>
                  <!-- 材料名 -->
                  <v-col cols="4">
                    <div
                      class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                    >
                      <v-icon
                        icon="mdi-package-variant"
                        color="orange"
                        size="14"
                      />
                      {{ formatInventoryCategoryType(item.categoryId) }}
                    </div>
                  </v-col>

                  <!-- 金額（税抜き） -->
                  <v-col cols="4">
                    <div
                      class="p-2 bg-orange-50 rounded text-sm text-right font-semibold text-orange-800"
                    >
                      {{ item.amount.toLocaleString() }}円
                    </div>
                  </v-col>

                  <!-- 備考 -->
                  <v-col cols="4">
                    <div
                      class="p-2 bg-orange-50 rounded text-sm text-right font-semibold text-orange-800"
                    >
                      {{ item.remarks }}
                    </div>
                  </v-col>
                </v-row>
                <v-divider
                  v-if="index < summary.items.length - 1"
                  class="my-3"
                />
              </div>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </div>

      <!-- データがない場合の表示 -->
      <div
        v-if="summary.items.length === 0 && !loading"
        class="p-8 text-center text-gray-500"
      >
        <v-icon
          icon="mdi-package-off"
          size="48"
          color="grey-lighten-1"
          class="mb-2"
        />
        <p>在庫引き充て処理のデータがありません</p>
      </div>
    </template>
  </div>
</template>
