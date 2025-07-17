<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'administrators-roles-new')
const isFetching = ref(false)

const editRoleStore = useEditRoleStore()
const { role } = storeToRefs(editRoleStore)
const { getRoleById, createRole, updateRole, resetRole, deleteRole } =
  editRoleStore

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const { handleApiError } = useApiErrorHandling()
const { validateRoleData } = useRoleValidation()

onMounted(async () => {
  // MEMO: ID = 1 はデフォルトの権限グループなので編集不可
  if (id === 1) {
    navigateTo({ name: 'administrators-roles' })
    showError('デフォルトの権限グループは編集できません。', 5000)
    return
  }

  isFetching.value = true
  try {
    resetRole()
    if (isNewPage.value) return

    await fetchRoleById()
  } finally {
    isFetching.value = false
  }
})

const fetchRoleById = async () => {
  try {
    await getRoleById(id)
  } catch (err) {
    handleApiError(err, '権限グループの取得に失敗しました。')
  }
}

const onSubmit = async () => {
  if (!role.value) return

  const validationResult = validateRoleData(role.value)
  if (!validationResult.isValid) {
    showError(
      `必須項目が未入力です: ${validationResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isFetching.value = true
    if (isNewPage.value) {
      await createRole(role.value)
    } else {
      await updateRole(id, role.value)
    }

    navigateTo({ name: 'administrators-roles' })
    showSuccess(
      isNewPage.value
        ? '権限グループを登録しました。'
        : '権限グループを更新しました。',
      5000
    )
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '権限グループの登録に失敗しました。'
        : '権限グループの更新に失敗しました。'
    )
  } finally {
    isFetching.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'administrators-roles' })
}

const onClickDelete = async () => {
  if (!role.value) return
  if (!confirm('本当に削除しますか？')) return

  try {
    await deleteRole(id)
    navigateTo({ name: 'administrators-roles' })
    showSuccess('権限グループを削除しました。', 5000)
  } catch (err) {
    handleApiError(err, '権限グループの削除に失敗しました。')
  }
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiRolesEditForm
    v-model="role"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
