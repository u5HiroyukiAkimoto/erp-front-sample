<script setup lang="ts">
import type { SearchConditions } from '~/components/containers/monthly-cost-forecast/types/search'

const searchConditions = ref<SearchConditions>({
  recordingMonth: '',
  departmentId: null,
})

const { handleApiError } = useApiErrorHandling()

onMounted(async () => {
  await fetchDepartmentList()
})

const onSearch = async () => {
  console.log(searchConditions.value)
}

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)

const fetchDepartmentList = async () => {
  try {
    await fetchDepartments()
  } catch (error) {
    handleApiError(error, '部門データの取得に失敗しました。')
  }
}

const departmentOptions = computed(() => {
  return departments.value.map((dept) => ({
    value: dept.id,
    title: dept.name,
  }))
})
</script>

<template>
  <div class="p-4 bg-primary-light">
    <UiMonthlyCostForecastSearch
      v-model="searchConditions"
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
