<script setup lang="ts">
import type { BaseAutoCompleteOption } from '@/components/containers/transactions/types'

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'masters-departments-new')
const fetching = ref(false)

const { handleApiError } = useApiErrorHandling()
const { validateDepartmentData } = useDepartmentValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

// 拠点一覧を取得
const locationStore = useLocationStore()
const { locations } = storeToRefs(locationStore)
const { fetchLocations } = locationStore

onMounted(async () => {
  resetDepartment()
  // 拠点一覧を取得
  await fetchLocations()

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

// 拠点選択肢を変換
const locationOptions = computed<BaseAutoCompleteOption[]>(() => {
  return locations.value.map((location) => ({
    value: location.id,
    title: `${location.code} - ${location.name}`,
  }))
})

// 拠点選択時に拠点名を更新
const onLocationChange = (locationId: number | undefined) => {
  if (!locationId) {
    department.value.locationName = ''
    return
  }
  const selectedLocation = locations.value.find((loc) => loc.id === locationId)
  if (selectedLocation) {
    department.value.locationName = selectedLocation.name
  }
}

// locationIdが変更されたときに拠点名を更新
watch(() => department.value.locationId, onLocationChange)

const isSubmitting = ref(false)
const onSubmit = async () => {
  if (isSubmitting.value) return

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
    :location-options="locationOptions"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @delete="onClickDelete"
  />
</template>
