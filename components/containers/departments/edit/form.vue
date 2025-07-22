<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-departments-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateDepartmentData } = useDepartmentValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  resetDepartment()
  if (isNewPage.value) return

  fetching.value = true
  await fetchDepartmentById()
  fetching.value = false
})

const fetchDepartmentById = async () => {
  try {
    await getDepartmentById(id)
  } catch (err) {
    handleApiError(err, '部門データの取得に失敗しました。')
  }
}

const departmentEditStore = useDepartmentEditStore()
const {
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  resetDepartment,
} = departmentEditStore
const { department } = storeToRefs(departmentEditStore)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return
  if (!department.value) return

  // バリデーション実行
  const validationResult = validateDepartmentData(department.value)
  if (!validationResult.isValid) {
    showError(
      `必須項目が未入力です: ${validationResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isSubmitting.value = true

    if (isNewPage.value) {
      await createDepartment()
      showSuccess('部門を新規登録しました')
    } else {
      await updateDepartment(id)
      showSuccess('部門を更新しました')
    }
    navigateTo('/masters/departments')
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '部門の登録に失敗しました。'
        : '部門の更新に失敗しました。'
    )
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-departments' })
}

const onClickDelete = async () => {
  if (!department.value) return
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteDepartment(id)
    showSuccess('部門を削除しました')
    navigateTo('/masters/departments')
  } catch (err) {
    handleApiError(err, '部門の削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <UiDepartmentsEditForm
    v-model="department"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
