<script setup lang="ts">
import { DEPARTMENT_OPTIONS } from '@/constants/orders'
import type { SearchOrders } from '@/components/containers/orders/types/search'

const searchOrders = ref<SearchOrders>({
  department: '',
  projectName: '',
  siteId: '',
  orderId: '',
  constructionName: '',
  constructionStatus: '',
  managerName: '',
})

// 検索実行関数
const onSearch = () => {
  // 値があるものだけ抽出してクエリパラメータに変換
  const filtered = Object.entries(searchOrders.value)
    .filter((entry) => {
      const val = entry[1]
      return val !== '' && val !== null && val !== undefined
    })
    .reduce<Record<string, string>>((acc, [key, val]) => {
      acc[key] = String(val)
      return acc
    }, {})

  const queryParams = new URLSearchParams(filtered).toString()

  console.log('検索条件用パラメーター:', queryParams)
}

const departmentOptions = computed(() => {
  return DEPARTMENT_OPTIONS.map((option) => ({
    label: option.label,
    value: option.value,
  }))
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center py-3">
        <v-icon class="mr-5">mdi-magnify</v-icon>
        <p class="text-sm font-bold">オーダーID検索</p>
      </div>
    </div>

    <UiOrdersSearch
      v-model="searchOrders"
      :department-options
      @submit="onSearch"
    />
  </div>
</template>

<style scoped>
:deep(.v-input__details) {
  display: none;
}
</style>
