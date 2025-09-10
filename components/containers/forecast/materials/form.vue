<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateMaterialData } = useForecastValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastMaterialStore = useForecastMaterialStore()
const { updateForecastsMaterial } = forecastMaterialStore
const { materials, validationMaterials } = storeToRefs(forecastMaterialStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  const validationMaterialResult = validateMaterialData(materials.value)
  if (!validationMaterialResult.isValid) {
    showError(
      `金額を入力してください: ${validationMaterialResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isSubmitting.value = true

    await updateForecastsMaterial(materials.value.id)
    showSuccess('原価予測を更新しました')
  } catch (err) {
    handleApiError(err, '原価予測の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <UiLoading :is-fetching="apiFetching" />
    <UiForecastFormMaterials
      v-model="materials"
      :disabled="validationMaterials"
      :is-show-only="false"
    />
  </form>
</template>
