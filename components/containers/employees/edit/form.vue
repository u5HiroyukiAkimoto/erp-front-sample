<script setup lang="ts">
const employeeEditStore = useEmployeeEditStore()
const { employee } = storeToRefs(employeeEditStore)
const { getEmployeeById, resetEmployee, createEmployee } = employeeEditStore

const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'employees-new')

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

  // バリデーション
  if (!employee.value.number) {
    handleApiError(new Error('社員番号は必須です'), '入力エラー')
    return
  }

  if (!employee.value.lastName) {
    handleApiError(new Error('姓は必須です'), '入力エラー')
    return
  }

  if (!employee.value.firstName) {
    handleApiError(new Error('名は必須です'), '入力エラー')
    return
  }

  if (!employee.value.email) {
    handleApiError(new Error('メールアドレスは必須です'), '入力エラー')
    return
  }

  if (
    !employee.value.departmentIds ||
    employee.value.departmentIds.length === 0
  ) {
    handleApiError(new Error('所属部署は必須です'), '入力エラー')
    return
  }

  try {
    if (isNewPage.value) {
      // 新規登録
      await createEmployee(employee.value)
      // 成功時は一覧画面へ遷移
      navigateTo({ name: 'employees' })
    } else {
      // 更新処理（未実装）
      console.log('update')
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
