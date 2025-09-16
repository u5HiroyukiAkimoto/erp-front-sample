<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-branches-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateBranchData } = useBranchValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  resetBranch()
  if (isNewPage.value) return

  fetching.value = true
  await fetchBranchById()
  fetching.value = false
})

const fetchBranchById = async () => {
  try {
    await getBranchById(id)
  } catch (err) {
    handleApiError(err, '拠点データの取得に失敗しました。')
  }
}

const branchEditStore = useBranchEditStore()
const { getBranchById, createBranch, updateBranch, resetBranch, deleteBranch } =
  branchEditStore
const { branch } = storeToRefs(branchEditStore)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return

  // バリデーション実行
  const validationResult = validateBranchData(branch.value)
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
      await createBranch()
      showSuccess('拠点を新規登録しました')
    } else {
      await updateBranch(id)
      showSuccess('拠点を更新しました')
    }
    navigateTo('/masters/branches')
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '拠点の登録に失敗しました。'
        : '拠点の更新に失敗しました。'
    )
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-branches' })
}

const onClickDelete = async () => {
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteBranch(id)
    showSuccess('拠点を削除しました')
    navigateTo('/masters/branches')
  } catch (err) {
    handleApiError(err, '拠点の削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <UiBranchesEditForm
    v-model="branch"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
