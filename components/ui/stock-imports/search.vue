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
      <!-- 月選択 -->
      <v-col cols="12" md="4">
        <UiFormMonthSelect
          v-model="searchConditions.recordingStart"
          label="検索月選択"
          tooltip="検索月を選択してください"
          placeholder="月を選択"
        />
      </v-col>
    </v-row>
  </v-form>
</template>
