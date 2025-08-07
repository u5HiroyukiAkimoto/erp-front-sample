<script setup lang="ts">
import dayjs from 'dayjs'
import type { PersistedUnpaidItem } from '@/components/containers/reports/edit/unpaid/types'

type Props = {
  items: PersistedUnpaidItem[]
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false,
})
</script>

<template>
  <h3 class="text-lg font-semibold mb-3">既存の未払い</h3>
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

    <!-- 永続化された未払い項目（表示のみ） -->
    <div
      v-for="(item, index) in items"
      :key="`persisted-${item.id}`"
      class="mb-3"
    >
      <v-row align="center" dense>
        <!-- 発注先 -->
        <v-col cols="2">
          <div class="ml-2 p-2 bg-gray-50 rounded text-sm">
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
          <div class="p-2 bg-gray-50 rounded text-sm text-right">
            {{ item.actualAmount.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 区分 -->
        <v-col cols="2">
          <div class="p-2 bg-gray-50 rounded text-sm">
            {{ item.categoryId === 1 ? '材料費' : '外注費' }}
          </div>
        </v-col>

        <!-- 支払期日 -->
        <v-col cols="2">
          <div class="p-2 bg-gray-50 rounded text-sm">
            {{ dayjs(item.dueDate).format('YYYY年MM月') }}
          </div>
        </v-col>

        <!-- 理由 -->
        <v-col cols="2">
          <div class="p-2 bg-gray-50 rounded text-sm">
            {{ item.reason }}
          </div>
        </v-col>
      </v-row>
      <v-divider v-if="index < items.length - 1" class="my-3" />
    </div>
  </div>
</template>
