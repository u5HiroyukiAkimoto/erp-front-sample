<script setup lang="ts">
const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-locations-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateLocationData } = useLocationValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

onMounted(async () => {
  resetLocation()
  if (isNewPage.value) return

  fetching.value = true
  await fetchLocationById()
  fetching.value = false
})

const fetchLocationById = async () => {
  try {
    await getLocationById(id)
  } catch (err) {
    handleApiError(err, '拠点データの取得に失敗しました。')
  }
}

const locationEditStore = useLocationEditStore()
const {
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation,
  resetLocation,
} = locationEditStore
const { location } = storeToRefs(locationEditStore)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return

  // バリデーション実行
  const validationResult = validateLocationData(location.value)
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
      await createLocation()
      showSuccess('拠点を新規登録しました')
    } else {
      await updateLocation(id)
      showSuccess('拠点を更新しました')
    }
    navigateTo('/masters/locations')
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
  navigateTo({ name: 'masters-locations' })
}

const onClickDelete = async () => {
  if (!confirm('本当に削除しますか？')) return

  try {
    isSubmitting.value = true
    await deleteLocation(id)
    showSuccess('拠点を削除しました')
    navigateTo('/masters/locations')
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
  <UiLocationsEditForm
    v-model="location"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
