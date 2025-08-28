<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

const searchConditions = defineModel<SearchConditions>()

const typeList = [
  { label: '全て', value: null },
  { label: '未成', value: false },
  { label: '完成', value: true },
]

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}

// 入力リセット関数
const resetForm = () => {
  if (searchConditions.value) {
    const targetMonth = dayjs().subtract(1, 'month').startOf('day').toDate()
    searchConditions.value.siteId = ''
    searchConditions.value.orderCode = ''
    searchConditions.value.recordingDate = targetMonth
    searchConditions.value.isDone = null
    searchConditions.value.scheduledInspectionStart = ''
    searchConditions.value.scheduledInspectionEnd = ''
  }
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center">
        <v-icon class="mr-2">mdi-magnify</v-icon>
        <p class="text-sm font-bold">オーダーID検索</p>
      </div>
    </div>

    <v-form @submit.prevent="handleSubmit">
      <v-row dense>
        <!-- 対象年月 -->
        <v-col cols="12" md="6">
          <UiFormMonthSelect
            v-model:start="(searchConditions as SearchConditions).recordingDate"
            label="対象年月"
            tooltip="対象の年月を選択してください"
            placeholder="開始月を選択"
            :is-clearable="false"
          />
        </v-col>

        <!-- オーダーID/物件ID -->
        <v-col cols="12" md="6">
          <UiFormTextField
            v-model="(searchConditions as SearchConditions).orderCode"
            label="オーダーID/物件ID"
            tooltip="オーダーIDまたは物件IDを入力してください"
            placeholder="オーダーIDまたは物件IDを入力"
          />
        </v-col>

        <!-- サイトID -->
        <v-col cols="12" md="6">
          <UiFormTextField
            v-model="(searchConditions as SearchConditions).siteId"
            label="サイトID"
            tooltip="サイトIDを入力してください"
            placeholder="サイトIDを入力"
          />
        </v-col>

        <!-- 完成/未成の種別 -->
        <v-col cols="12" md="2">
          <UiFormSelect
            v-model="(searchConditions as SearchConditions).isDone"
            label="完成/未成の種別"
            tooltip="完成/未成の種別を選択してください"
            :items="typeList"
            placeholder="完成/未成の種別を選択"
          />
        </v-col>

        <!-- 検収予定月 範囲 -->
        <v-col cols="12" md="6">
          <UiFormMonthRange
            v-model:start="(searchConditions as SearchConditions).scheduledInspectionStart"
            v-model:end="(searchConditions as SearchConditions).scheduledInspectionEnd"
            label="検収予定月（範囲）"
            tooltip="検収予定月の範囲を選択してください"
            start-placeholder="開始月を選択"
            end-placeholder="終了月を選択"
          />
        </v-col>
      </v-row>

      <v-col class="flex justify-center">
        <v-btn color="grey-lighten-1" width="120" @click="resetForm">
          リセット
        </v-btn>
        <v-btn color="primaryDark" width="120" type="submit" class="ml-4">
          検索
        </v-btn>
      </v-col>
    </v-form>
  </div>
</template>
