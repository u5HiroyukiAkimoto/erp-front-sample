<script setup lang="ts">
import { WORK_IN_PROGRESS_DETAILS_TABLE_HEADERS } from '@/constants/reports/work-in-progress-details'

interface WorkInProgressDetail {
  amount: number
  category: string
  targetMonth: string
  type: 'material' | 'outsourcing'
  formattedAmount: string
}

interface Props {
  details: WorkInProgressDetail[]
}

const props = defineProps<Props>()

// アイコンとカラーの取得関数を統合
const getCategoryConfig = (category: string) => {
  return category === '材料費'
    ? { icon: 'mdi-package-variant', color: 'success' }
    : { icon: 'mdi-account-hard-hat', color: 'primaryDark' }
}
</script>

<template>
  <div>
    <!-- ヘッダー -->
    <div class="mb-4">
      <h4 class="text-lg font-semibold text-gray-800 flex items-center gap-2">
        <v-icon icon="mdi-clipboard-list" color="primary" size="20" />
        仕掛り明細
      </h4>
      <p class="text-sm text-gray-600 mt-1">
        仕掛処理で入力された材料費・外注費の詳細情報
      </p>
    </div>

    <!-- データがない場合の表示 -->
    <div v-if="!props.details.length" class="text-center py-12">
      <div class="bg-gray-50 rounded-lg p-8">
        <v-icon
          icon="mdi-information-outline"
          size="64"
          color="gray"
          class="mb-4"
        />
        <h3 class="text-lg font-medium text-gray-800 mb-2">
          仕掛り明細データがありません
        </h3>
        <p class="text-gray-500">
          仕掛処理が完了していないか、材料費・外注費の入力がありません
        </p>
      </div>
    </div>

    <!-- テーブル表示 -->
    <v-card v-else variant="outlined" class="mb-4">
      <v-data-table
        :headers="WORK_IN_PROGRESS_DETAILS_TABLE_HEADERS"
        :items="props.details"
        items-per-page="10"
        density="comfortable"
      >
        <!-- カテゴリカラムのカスタマイズ -->
        <template #[`item.category`]="{ item }">
          <v-chip
            :color="getCategoryConfig(item.category).color"
            size="small"
            variant="tonal"
            class="font-bold"
          >
            <v-icon
              :icon="getCategoryConfig(item.category).icon"
              size="16"
              class="mr-1"
            />
            {{ item.category }}
          </v-chip>
        </template>

        <!-- 金額カラムのカスタマイズ -->
        <template #[`item.formattedAmount`]="{ item }">
          <span class="font-mono text-gray-700">
            {{ item.formattedAmount }}円
          </span>
        </template>

        <!-- 該当月カラムのカスタマイズ -->
        <template #[`item.targetMonth`]="{ item }">
          <v-chip
            color="blue-grey"
            size="small"
            variant="outlined"
            class="font-medium"
          >
            <v-icon icon="mdi-calendar-month" size="14" class="mr-1" />
            {{ item.targetMonth }}
          </v-chip>
        </template>
      </v-data-table>
    </v-card>

    <!-- フッター情報 -->
    <div
      v-if="props.details.length"
      class="mt-3 text-sm text-gray-600 text-center"
    >
      <v-icon icon="mdi-information" size="16" class="mr-1" />
      表示されている金額は税抜価格です
    </div>
  </div>
</template>
