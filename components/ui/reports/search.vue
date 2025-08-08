<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

const searchConditions = defineModel<SearchConditions>()

const typeList = [
  { label: '全て', value: 'all' },
  { label: '未成', value: 'unfinished' },
  { label: '完成', value: 'finished' },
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
    searchConditions.value.code = ''
    searchConditions.value.targetMonth = targetMonth
    searchConditions.value.status = 'all'
  }
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 対象年月 -->
      <v-col cols="12" md="6">
        <UiFormMonthSelect
          v-model:start="(searchConditions as SearchConditions).targetMonth"
          label="対象年月"
          tooltip="対象の年月を選択してください"
          placeholder="開始月を選択"
          :is-clearable="false"
        />
      </v-col>

      <!-- オーダーID/物件ID -->
      <v-col cols="12" md="6">
        <UiFormTextField
          v-model="(searchConditions as SearchConditions).code"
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
          v-model="(searchConditions as SearchConditions).status"
          label="完成/未成の種別"
          tooltip="完成/未成の種別を選択してください"
          :items="typeList"
          placeholder="完成/未成の種別を選択"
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
</template>
