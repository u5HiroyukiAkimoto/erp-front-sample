<script setup lang="ts">
import dayjs from 'dayjs'
import type { PersistedUnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

type Props = {
  items: PersistedUnpaidItem[]
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
})

const emit = defineEmits<{
  updateActualAmount: [index: number, actualAmount: number]
  submit: []
  cancel: []
}>()

// 個別項目を更新
const updateActualAmount = (index: number, actualAmount: string | number) => {
  const numericAmount =
    typeof actualAmount === 'string'
      ? parseFloat(actualAmount) || 0
      : actualAmount

  emit('updateActualAmount', index, numericAmount)
}

const isDisabled = computed(() => props.items.every((item) => !item.isEditable))
</script>

<template>
  <div>
    <h3 class="text-lg font-semibold mb-3 flex items-center gap-2">
      <v-icon icon="mdi-credit-card-clock" color="warning" size="20" />
      既存の未払い
    </h3>

    <div class="border rounded">
      <div class="mb-3 bg-gray-100 px-2 pt-1 rounded-t">
        <v-row dense>
          <v-col cols="2"> 発注先 </v-col>
          <v-col cols="2"> 予定金額（税抜） </v-col>
          <v-col cols="2"> 実清算計上金額（税抜） </v-col>
          <v-col cols="2"> 区分 </v-col>
          <v-col cols="2"> 支払期日 </v-col>
          <v-col cols="2"> 理由 </v-col>
        </v-row>
        <v-divider class="mt-2" />
      </div>

      <div
        v-for="(item, index) in items"
        :key="`persisted-${item.id}`"
        class="mb-3"
      >
        <v-row align="center" dense>
          <!-- 発注先 -->
          <v-col cols="2">
            <div
              class="ml-2 p-2 bg-gray-50 rounded text-sm flex items-center gap-2"
            >
              <v-icon icon="mdi-domain" color="blue" size="14" />
              {{ item.payeeName }}
            </div>
          </v-col>

          <!-- 予定金額（税抜） -->
          <v-col cols="2">
            <div class="p-2 bg-gray-50 rounded text-sm text-right">
              {{ item.expectedAmount.toLocaleString() }}円
            </div>
          </v-col>

          <!-- 実清算計上金額（税抜） -->
          <v-col cols="2">
            <div
              class="p-2 rounded text-sm text-right"
              :class="item.isEditable ? 'bg-white' : 'bg-gray-50'"
            >
              <template v-if="item.isEditable">
                <v-text-field
                  color="primaryDark"
                  :model-value="item.actualAmount"
                  type="number"
                  :min="0"
                  hide-details
                  suffix="円"
                  @update:model-value="updateActualAmount(index, $event)"
                />
              </template>
              <template v-else>
                {{ item.actualAmount.toLocaleString() }}円
              </template>
            </div>
          </v-col>

          <!-- 区分 -->
          <v-col cols="2">
            <div class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1">
              <v-icon
                :icon="
                  item.categoryId === 1
                    ? 'mdi-package-variant'
                    : 'mdi-account-hard-hat'
                "
                :color="item.categoryId === 1 ? 'success' : 'primaryDark'"
                size="14"
              />
              {{ item.categoryId === 1 ? '材料費' : '外注費' }}
            </div>
          </v-col>

          <!-- 支払期日 -->
          <v-col cols="2">
            <div class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1">
              <v-icon icon="mdi-calendar-clock" color="warning" size="14" />
              {{ dayjs(item.dueDate).format('YYYY年MM月') }}
            </div>
          </v-col>

          <!-- 理由 -->
          <v-col cols="2">
            <div class="p-2 bg-gray-50 rounded text-sm flex items-center gap-1">
              <v-icon icon="mdi-comment-text" color="grey" size="14" />
              {{ item.reason }}
            </div>
          </v-col>
        </v-row>
        <v-divider v-if="index < items.length - 1" class="my-3" />
      </div>

      <!-- データがない場合の表示 -->
      <div
        v-if="items.length === 0 && !loading"
        class="p-8 text-center text-gray-500"
      >
        <v-icon
          icon="mdi-inbox"
          size="48"
          color="grey-lighten-1"
          class="mb-2"
        />
        <p>未払いデータがありません</p>
      </div>

      <!-- ローディング時の表示 -->
      <div v-if="loading" class="p-8 text-center">
        <v-progress-circular indeterminate color="primary" />
        <p class="mt-2 text-gray-600">データを読み込み中...</p>
      </div>
    </div>

    <div class="mt-4 flex justify-center gap-4">
      <v-btn
        color="grey"
        variant="outlined"
        min-width="120"
        :disabled="loading"
        @click="emit('cancel')"
      >
        キャンセル
      </v-btn>

      <v-btn
        color="primaryDark"
        min-width="160"
        :disabled="isDisabled"
        :loading="loading"
        type="submit"
        @click="emit('submit')"
      >
        未払いを登録する
      </v-btn>
    </div>
  </div>
</template>
