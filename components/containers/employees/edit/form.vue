<script setup lang="ts">
const employeeEditStore = useEmployeeEditStore()
const { employee } = storeToRefs(employeeEditStore)
const { getEmployeeById, resetEmployee, createEmployee, updateEmployee } =
  employeeEditStore

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const { handleApiError } = useApiErrorHandling()
const { validateEmployeeData } = useEmployeeValidation()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-employees-new')

const isFetching = ref(false)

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
  if (!employee.value) return

  // バリデーション実行
  const validationResult = validateEmployeeData(employee.value)
  if (!validationResult.isValid) {
    showError(
      `必須項目が未入力です: ${validationResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    if (isNewPage.value) {
      await createEmployee()
      navigateTo({ name: 'masters-employees' })
      showSuccess('社員を新規登録しました')
    } else {
      await updateEmployee(id)
      navigateTo({ name: 'masters-employees-id', params: { id } })
      showSuccess('社員情報を更新しました')
    }
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '社員の登録に失敗しました。'
        : '社員の更新に失敗しました。'
    )
  }
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'masters-employees' })
    return
  }
  navigateTo({ name: 'masters-employees-id', params: { id } })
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
