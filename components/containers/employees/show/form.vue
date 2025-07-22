<script setup lang="ts">
const route = useRoute()
const employeeId = Number(route.params.id)

const employeeEditStore = useEmployeeEditStore()
const { employeeDisplay } = storeToRefs(employeeEditStore)
const { getEmployeeByIdForDisplay } = employeeEditStore

const { handleApiError } = useApiErrorHandling()

const isFetching = ref(false)

onMounted(async () => {
  isFetching.value = true
  try {
    await getEmployeeByIdForDisplay(employeeId)
  } catch (err) {
    handleApiError(err, '社員データの取得に失敗しました。')
  } finally {
    isFetching.value = false
  }
})

const onClickToEditPage = () => {
  navigateTo(`/masters/employees/${employeeId}/edit`)
}
</script>

<template>
  <UiLoading :is-fetching="isFetching" />
  <UiEmployeesShowDisplay
    :employee="employeeDisplay"
    @to-edit-page="onClickToEditPage"
  />
</template>
