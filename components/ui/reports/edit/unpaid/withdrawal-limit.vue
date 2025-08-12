<script setup lang="ts">
interface Props {
  loading?: boolean
  withdrawalLimit?: number | null
  totalWithdrawalAmount?: number
  usagePercentage?: number
  remainingAmount?: number
  progressColor?: 'error' | 'warning' | 'success'
  showAlert?: boolean
  alertMessage?: string
  alertType?: 'error' | 'warning' | 'info'
}

withDefaults(defineProps<Props>(), {
  loading: false,
  withdrawalLimit: null,
  totalWithdrawalAmount: 0,
  usagePercentage: 0,
  remainingAmount: 0,
  progressColor: 'success',
  showAlert: false,
  alertMessage: '',
  alertType: 'info',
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
              :class="`text-${progressColor}-darken-2`"
            >
              {{ usagePercentage }}%
            </span>
          </div>
          <v-progress-linear
            :model-value="usagePercentage"
            :color="progressColor"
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
