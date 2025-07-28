<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-industries-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateIndustryData } = useIndustryValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  resetIndustry()
  if (isNewPage.value) return

  fetching.value = true
  await fetchIndustryById()
  fetching.value = false
})

const fetchIndustryById = async () => {
  try {
    await getIndustryById(id)
  } catch (err) {
    handleApiError(err, '業種データの取得に失敗しました。')
  }
}

const industryEditStore = useIndustryEditStore()
const {
  getIndustryById,
  createIndustry,
  updateIndustry,
  resetIndustry,
  deleteIndustry,
} = industryEditStore
const { industry } = storeToRefs(industryEditStore)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return

  // バリデーション実行
  const validationResult = validateIndustryData(industry.value)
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
      await createIndustry()
      showSuccess('業種を新規登録しました')
    } else {
      await updateIndustry(id)
      showSuccess('業種を更新しました')
    }
    navigateTo('/masters/industries')
  } catch (err) {
    handleApiError(
      err,
      isNewPage.value
        ? '業種の登録に失敗しました。'
        : '業種の更新に失敗しました。'
    )
  } finally {
    isSubmitting.value = false
  }
}

const onClickCancel = () => {
  navigateTo({ name: 'masters-industries' })
}

const onClickDelete = async () => {
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteIndustry(id)
    showSuccess('建設業種を削除しました')
    navigateTo('/masters/industries')
  } catch (err) {
    handleApiError(err, '建設業種の削除に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <UiIndustriesEditForm
    v-model="industry"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
