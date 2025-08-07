<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

// const stocks = [
//   {
//     id: 1,
//     orderId: 'R0001',
//     outboundAmount: 1000000,
//     departmentName: '部署名（略称）が入ります',
//     constructionName: '工事名AAA',
//     category: '材料',
//     remarks: '備考テキスト',
//   },
//   {
//     id: 2,
//     orderId: 'R0001',
//     outboundAmount: 1000000,
//     departmentName: '部署名（略称）が入ります',
//     constructionName: '工事名AAA',
//     category: '材料',
//     remarks: '備考テキスト',
//   },
//   {
//     id: 3,
//     orderId: 'R0001',
//     outboundAmount: 1000000,
//     departmentName: '部署名（略称）が入ります',
//     constructionName: '工事名AAA',
//     category: '材料',
//     remarks: '備考テキスト',
//   },
// ]

onMounted(async () => {
  fetching.value = true
  await fetchDepartmentList()
  fetching.value = false
})

const stockStore = useStockStore()
const { fetchStocks } = stockStore
const { stocks } = storeToRefs(stockStore)

const fetchDepartmentList = async () => {
  try {
    await fetchStocks()
  } catch (error) {
    handleApiError(error, '部門データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiStockImportsTable :items="stocks" :loading="fetching" />
</template>
