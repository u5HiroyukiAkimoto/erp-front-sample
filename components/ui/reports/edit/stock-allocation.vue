<script setup lang="ts">
import type { StockAllocationSummary } from '@/components/containers/reports/edit/types/stock-allocation'

type Props = {
  summary: StockAllocationSummary
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

// 詳細内訳の表示状態
const showDetails = ref(false)

// 日付のフォーマット
const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  })
}

// 詳細内訳の表示/非表示を切り替え
const toggleDetails = () => {
  showDetails.value = !showDetails.value
}
</script>

<template>
  <div>
    <!-- ヘッダー -->
    <h3 class="text-lg font-semibold mb-3 flex items-center gap-2">
      <v-icon icon="mdi-package-variant" color="orange" size="20" />
      在庫引き充て処理（材料費）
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
          <!-- 詳細内訳のヘッダー（クリック可能） -->
          <div
            class="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
            @click="toggleDetails"
          >
            <h4
              class="text-md font-semibold text-gray-700 flex items-center gap-2"
            >
              <v-icon icon="mdi-table-large" color="blue-grey" size="16" />
              内訳詳細 ({{ summary.items.length }}件)
            </h4>
            <v-icon
              :icon="showDetails ? 'mdi-chevron-up' : 'mdi-chevron-down'"
              color="blue-grey"
              size="20"
              class="transition-transform"
            />
          </div>

          <!-- 詳細内訳テーブル（アコーディオン） -->
          <v-expand-transition>
            <div v-if="showDetails" class="mt-3">
              <div class="mb-3 bg-gray-100 px-2 pt-1 rounded">
                <v-row dense>
                  <v-col cols="2">処理月</v-col>
                  <v-col cols="3">材料名</v-col>
                  <v-col cols="2">数量</v-col>
                  <v-col cols="2">単位</v-col>
                  <v-col cols="3">金額（税抜き）</v-col>
                </v-row>
                <v-divider class="mt-2" />
              </div>

              <div
                v-for="(item, index) in summary.items"
                :key="`stock-${item.id}`"
                class="mb-3"
              >
                <v-row align="center" dense>
                  <!-- 処理月 -->
                  <v-col cols="2">
                    <div
                      class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                    >
                      <v-icon icon="mdi-calendar" color="blue-grey" size="14" />
                      {{ formatDate(item.processedDate) }}
                    </div>
                  </v-col>

                  <!-- 材料名 -->
                  <v-col cols="3">
                    <div
                      class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                    >
                      <v-icon
                        icon="mdi-package-variant"
                        color="orange"
                        size="14"
                      />
                      {{ item.materialName }}
                    </div>
                  </v-col>

                  <!-- 数量 -->
                  <v-col cols="2">
                    <div class="p-2 bg-gray-50 rounded text-sm text-right">
                      {{ item.quantity ? item.quantity.toLocaleString() : '-' }}
                    </div>
                  </v-col>

                  <!-- 単位 -->
                  <v-col cols="2">
                    <div
                      class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1"
                    >
                      <v-icon icon="mdi-ruler" color="blue-grey" size="14" />
                      {{ item.unit || '-' }}
                    </div>
                  </v-col>

                  <!-- 金額（税抜き） -->
                  <v-col cols="3">
                    <div
                      class="p-2 bg-orange-50 rounded text-sm text-right font-semibold text-orange-800"
                    >
                      {{ item.amount.toLocaleString() }}円
                    </div>
                  </v-col>
                </v-row>
                <v-divider
                  v-if="index < summary.items.length - 1"
                  class="my-3"
                />
              </div>
            </div>
          </v-expand-transition>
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
  </div>
</template>
