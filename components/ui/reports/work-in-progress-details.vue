<script setup lang="ts">
type WorkInProgressDetail = {
  amount: number
  category: string
  targetMonth: string
  type: 'material' | 'outsourcing'
  formattedAmount: string
}

type Props = {
  details: WorkInProgressDetail[]
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})
</script>

<template>
  <div>
    <!-- ヘッダー -->
    <h3 class="text-lg font-semibold mb-3 flex items-center gap-2">
      <v-icon icon="mdi-cogs" color="primary" size="20" />
      仕掛り明細
    </h3>

    <div class="border rounded">
      <div class="mb-3 bg-gray-100 px-2 pt-1 rounded-t">
        <v-row dense>
          <v-col cols="4"> 区分 </v-col>
          <v-col cols="4"> 金額（税抜） </v-col>
          <v-col cols="4"> 該当月 </v-col>
        </v-row>
        <v-divider class="mt-2" />
      </div>

      <div
        v-for="(detail, index) in details"
        :key="`work-progress-${index}`"
        class="mb-3"
      >
        <v-row align="center" dense>
          <!-- 区分 -->
          <v-col cols="4">
            <div
              class="ml-2 p-2 bg-gray-50 rounded text-sm flex items-center gap-2"
            >
              <v-icon
                :icon="
                  detail.category === '材料費'
                    ? 'mdi-package-variant'
                    : 'mdi-account-hard-hat'
                "
                :color="
                  detail.category === '材料費' ? 'success' : 'primaryDark'
                "
                size="16"
              />
              {{ detail.category }}
            </div>
          </v-col>

          <!-- 金額（税抜） -->
          <v-col cols="4">
            <div class="p-2 bg-gray-50 rounded text-sm text-right font-mono">
              {{ detail.formattedAmount }}円
            </div>
          </v-col>

          <!-- 該当月 -->
          <v-col cols="4">
            <div class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1">
              <v-icon icon="mdi-calendar-month" color="blue-grey" size="14" />
              {{ detail.targetMonth }}
            </div>
          </v-col>
        </v-row>
        <v-divider v-if="index < details.length - 1" class="my-3" />
      </div>

      <!-- データがない場合の表示 -->
      <div
        v-if="details.length === 0 && !loading"
        class="p-8 text-center text-gray-500"
      >
        <v-icon
          icon="mdi-inbox"
          size="48"
          color="grey-lighten-1"
          class="mb-2"
        />
        <p>仕掛り明細データがありません</p>
      </div>

      <!-- ローディング時の表示 -->
      <div v-if="loading" class="p-8 text-center">
        <v-progress-circular indeterminate color="primary" />
        <p class="mt-2 text-gray-600">データを読み込み中...</p>
      </div>
    </div>

    <!-- フッター情報 -->
    <div
      class="mt-3 text-sm text-gray-600 text-center flex items-center justify-center gap-1"
    >
      <v-icon icon="mdi-information" size="16" />
      表示されている金額は税抜価格です
    </div>
  </div>
</template>
