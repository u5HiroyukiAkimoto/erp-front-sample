<script setup lang="ts">
import type { SearchConditions } from '@/components/containers/stock-imports/types/search'

const searchConditions = ref<SearchConditions>({
  recordingStart: '',
  recordingEnd: '',
})

const onSearch = async () => {
  console.log('search')
}
</script>

<template>
  <div class="p-4 bg-primary-light">
    <UiStockImportsSearch v-model="searchConditions" @submit="onSearch" />
  </div>
</template>
