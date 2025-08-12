<script setup lang="ts">
interface Props {
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})

// ストアから直接値を取得
const unpaidWithdrawalStore = useUnpaidWithdrawalStore()
const { withdrawalLimit, totalWithdrawalAmount } = storeToRefs(
  unpaidWithdrawalStore
)

// 上限金額に対する使用率を計算
const usagePercentage = computed(() => {
  if (!withdrawalLimit.value || withdrawalLimit.value === 0) return 0
  return Math.round((totalWithdrawalAmount.value / withdrawalLimit.value) * 100)
})

// 使用率に応じた色を決定
const getProgressColor = computed(() => {
  const percentage = usagePercentage.value
  if (percentage >= 90) return 'error'
  if (percentage >= 70) return 'warning'
  return 'success'
})

// 残り利用可能金額
const remainingAmount = computed(() => {
  if (!withdrawalLimit.value) return 0
  return Math.max(0, withdrawalLimit.value - totalWithdrawalAmount.value)
})

// アラートの表示判定
const showAlert = computed(() => {
  return usagePercentage.value >= 70
})

// アラートメッセージ
const alertMessage = computed(() => {
  const percentage = usagePercentage.value
  if (percentage >= 90) {
    return '上限金額の90%を超過しています。引き去り処理を慎重に行ってください。'
  }
  if (percentage >= 70) {
    return '上限金額の70%を超過しました。残り金額にご注意ください。'
  }
  return ''
})

// アラートの種類
const alertType = computed(() => {
  const percentage = usagePercentage.value
  if (percentage >= 90) return 'error'
  if (percentage >= 70) return 'warning'
  return 'info'
})
</script>

<template>
  <v-card class="mb-4" variant="text">
    <v-card-item>
      <v-card-title class="mb-3 flex items-center gap-2">
        <v-icon icon="mdi-cash-multiple" color="primary-dark" size="20" />
        <span class="text-lg font-semibold">引き去り処理上限金額</span>
      </v-card-title>

      <div v-if="loading" class="text-center py-4">
        <v-progress-circular indeterminate color="primary" size="24" />
        <span class="ml-2 text-gray-600">上限金額情報を読み込み中...</span>
      </div>

      <div v-else>
        <!-- 上限金額情報表示 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <!-- 上限金額 -->
          <div class="bg-blue-50 p-4 rounded-lg">
            <div class="text-sm text-gray-600 mb-1">上限金額</div>
            <div class="text-2xl font-bold text-blue-800">
              <template v-if="withdrawalLimit !== null">
                {{ withdrawalLimit.toLocaleString() }}円
              </template>
              <template v-else>
                <span class="text-gray-400">設定なし</span>
              </template>
            </div>
          </div>

          <!-- 現在使用金額 -->
          <div class="bg-orange-50 p-4 rounded-lg">
            <div class="text-sm text-gray-600 mb-1">現在の引き去り予定金額</div>
            <div class="text-2xl font-bold text-orange-800">
              {{ totalWithdrawalAmount.toLocaleString() }}円
            </div>
          </div>

          <!-- 残り利用可能金額 -->
          <div class="bg-green-50 p-4 rounded-lg">
            <div class="text-sm text-gray-600 mb-1">残り利用可能金額</div>
            <div
              class="text-2xl font-bold"
              :class="remainingAmount > 0 ? 'text-green-800' : 'text-red-800'"
            >
              {{ remainingAmount.toLocaleString() }}円
            </div>
          </div>
        </div>

        <!-- プログレスバー（上限金額が設定されている場合のみ表示） -->
        <div v-if="withdrawalLimit" class="mb-4">
          <div class="flex justify-between items-center mb-2">
            <span class="text-sm text-gray-600">使用率</span>
            <span
              class="text-sm font-medium"
              :class="`text-${getProgressColor}-darken-2`"
            >
              {{ usagePercentage }}%
            </span>
          </div>
          <v-progress-linear
            :model-value="usagePercentage"
            :color="getProgressColor"
            height="8"
            rounded
          />
        </div>

        <!-- アラート表示 -->
        <v-alert
          v-if="showAlert && withdrawalLimit"
          :type="alertType"
          variant="tonal"
          class="mb-0"
        >
          <template #prepend>
            <v-icon
              :icon="alertType === 'error' ? 'mdi-alert-circle' : 'mdi-alert'"
            />
          </template>
          {{ alertMessage }}
        </v-alert>

        <!-- 上限金額未設定時の注意メッセージ -->
        <v-alert
          v-if="!withdrawalLimit"
          type="info"
          variant="tonal"
          class="mb-0"
        >
          <template #prepend>
            <v-icon icon="mdi-information" />
          </template>
          上限金額が設定されていません。管理者にお問い合わせください。
        </v-alert>
      </div>
    </v-card-item>
  </v-card>
</template>
