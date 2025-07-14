<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-roles-new')
const isFetching = ref(false)

const editRoleStore = useEditRoleStore()
const { role } = storeToRefs(editRoleStore)
const { getRoleById, createRole, updateRole, resetRole } = editRoleStore

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const { handleApiError } = useApiErrorHandling()
const { validateRoleData } = useRoleValidation()

onMounted(async () => {
  isFetching.value = true
  try {
    resetRole()

    if (!isNewPage.value) {
      await fetchRoleById()
    }
  } finally {
    isFetching.value = false
  }
})

const fetchRoleById = async () => {
  try {
    await getRoleById(id)
  } catch (err) {
    handleApiError(err, 'ロールデータの取得に失敗しました。')
  }
}

const onSubmit = async () => {
  if (!role.value) return

  // バリデーション実行
  const validationResult = validateRoleData(role.value)
  if (!validationResult.isValid) {
    showError(
      `必須項目が未入力です: ${validationResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    if (isNewPage.value) {
      await createRole(role.value)
      navigateTo({ name: 'administrators-roles' })
      showSuccess('ロールを新規登録しました')
    } else {
      await updateRole(id, role.value)
      navigateTo({ name: 'administrators-roles-id', params: { id } })
      showSuccess('ロール情報を更新しました')
    }
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? 'ロールの登録に失敗しました。'
        : 'ロールの更新に失敗しました。'
    )
  }
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'administrators-roles' })
    return
  }
  navigateTo({ name: 'administrators-roles-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiRolesEditForm v-model="role" @submit="onSubmit" @cancel="onClickCancel" />
</template>
