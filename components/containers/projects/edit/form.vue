<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-projects-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateProjectData } = useProjectValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  fetching.value = true
  try {
    resetProject()

    const promises = [fetchDepartmentList()]
    if (!isNewPage.value) {
      promises.push(fetchProjectById())
    }

    await Promise.all(promises)
  } finally {
    fetching.value = false
  }
})

const fetchProjectById = async () => {
  try {
    await getProjectById(id)
  } catch (err) {
    handleApiError(err, 'プロジェクトデータの取得に失敗しました。')
  }
}

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)
const DepartmentOptions = computed(() => {
  return departments.value.map((department) => ({
    title: department.name,
    value: department.id,
  }))
})
const fetchDepartmentList = async () => {
  try {
    await fetchDepartments()
  } catch (err) {
    handleApiError(err, '部門データの取得に失敗しました。')
  }
}

const projectEditStore = useProjectEditStore()
const {
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  resetProject,
} = projectEditStore
const { project } = storeToRefs(projectEditStore)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return

  // バリデーション実行
  const validationResult = validateProjectData(project.value)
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
      await createProject()
      showSuccess('プロジェクトを新規登録しました')
    } else {
      await updateProject(id)
      showSuccess('プロジェクトを更新しました')
    }
    navigateTo('/masters/projects')
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? 'プロジェクトの登録に失敗しました。'
        : 'プロジェクトの更新に失敗しました。'
    )
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-projects' })
}

const onClickDelete = async () => {
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteProject(id)
    showSuccess('プロジェクトを削除しました')
    navigateTo('/masters/projects')
  } catch (err) {
    handleApiError(err, 'プロジェクトの削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <UiProjectsEditForm
    v-model="project"
    :departments="DepartmentOptions"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
