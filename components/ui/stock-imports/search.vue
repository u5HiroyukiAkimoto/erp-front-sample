<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/stock-imports/types/search'

const searchConditions = defineModel<SearchConditions>({
  default: {
    recordingStart: '',
    recordingEnd: '',
  },
})

const emit = defineEmits(['submit'])

const handleSubmit = () => {
  emit('submit')
}
</script>

<template>
  <v-form @submit.prevent="handleSubmit">
    <v-row dense>
      <!-- 検索期間 -->
      <v-col cols="12" md="4">
        <UiFormMonthRange
          v-model:start="searchConditions.recordingStart"
          v-model:end="searchConditions.recordingEnd"
          label="検索期間"
          tooltip="検索期間を選択してください"
          start-placeholder="開始月を選択"
          end-placeholder="終了月を選択"
        />
      </v-col>
    </v-row>
  </v-form>
</template>
