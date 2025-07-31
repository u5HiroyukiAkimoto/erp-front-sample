<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/reports/types/search'
import dayjs from 'dayjs'

const currentMonth = dayjs().subtract(1, 'month').startOf('day').toDate()
console.log('currentMonth', currentMonth)
const searchConditions = ref<SearchConditions>({
  targetMonth: currentMonth,
  code: '',
  siteId: '',
  type: 'all',
})

const onSearch = async () => {
  console.log('onSearch')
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

    <UiReportsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
