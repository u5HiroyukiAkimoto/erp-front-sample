<script setup lang="ts">
// const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

const stocks = [
  {
    id: 1,
    departmentName: '部署名（略称）が入ります',
    orderId: 'R0001',
    outboundAmount: 1000000,
    category: '材料',
    stockCode: 'KTE-ZAIKO-202501',
    stockValue: 1000000,
    remarks: '備考テキスト',
  },
  {
    id: 2,
    departmentName: '部署名（略称）が入ります',
    orderId: 'R0001',
    outboundAmount: 1000000,
    category: '材料',
    stockCode: 'KTE-ZAIKO-202501',
    stockValue: 1000000,
    remarks: '備考テキスト',
  },
  {
    id: 3,
    departmentName: '部署名（略称）が入ります',
    orderId: 'R0001',
    outboundAmount: 1000000,
    category: '材料',
    stockCode: 'KTE-ZAIKO-202501',
    stockValue: 1000000,
    remarks: '備考テキスト',
  },
]

// onMounted(async () => {
//   fetching.value = true
//   await fetchDepartmentList()
//   fetching.value = false
// })

// const departmentStore = useDepartmentStore()
// const { fetchDepartments } = departmentStore
// const { departments } = storeToRefs(departmentStore)

// const fetchDepartmentList = async () => {
//   try {
//     await fetchDepartments()
//   } catch (error) {
//     handleApiError(error, '部門データの取得に失敗しました。')
//   }
// }
</script>

<template>
  <UiStockImportsTable :items="stocks" :loading="fetching" />
</template>
