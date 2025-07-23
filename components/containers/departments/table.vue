<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchDepartmentList()
  fetching.value = false
})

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
</script>

<template>
  <UiDepartmentsTable :items="departments" :loading="fetching" />
</template>
