<script setup lang="ts">
const employeeEditStore = useEmployeeEditStore()
const { employee } = storeToRefs(employeeEditStore)
const { getEmployeeById, resetEmployee } = employeeEditStore

const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'employees-new')

onMounted(async () => {
  isFetching.value = true
  try {
    resetEmployee()

    const promises = [fetchDepartmentList(), fetchRoleList()]
    if (!isNewPage.value) {
      promises.push(fetchEmployeeById())
    }

    await Promise.all(promises)
  } finally {
    isFetching.value = false
  }
})

const isFetching = defineModel<boolean>({
  default: false,
})

const fetchEmployeeById = async () => {
  try {
    await getEmployeeById(id)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)
const projectOptions = computed(() => {
  return departments.value.map((department) => ({
    title: department.name,
    value: department.id,
  }))
})
const fetchDepartmentList = async () => {
  try {
    await fetchDepartments()
  } catch (err) {
    handleApiError(err, '部門の取得に失敗しました。')
  }
}

const roleStore = useRoleStore()
const { fetchRoles } = roleStore
const { roles } = storeToRefs(roleStore)
const roleOptions = computed(() => {
  return roles.value.map((role) => ({
    title: role.name,
    value: role.id,
  }))
})
const fetchRoleList = async () => {
  try {
    await fetchRoles()
  } catch (err) {
    handleApiError(err, '権限の取得に失敗しました。')
  }
}

const onSubmit = async () => {
  console.log('submit')
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'employees' })
    return
  }
  navigateTo({ name: 'employees-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiEmployeesEditForm
    v-model="employee"
    :department-options="projectOptions"
    :role-options="roleOptions"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
