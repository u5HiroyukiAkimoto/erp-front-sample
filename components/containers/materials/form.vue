<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateRequiredData, validateAmountConsistency } =
  useMaterialValidation()
const { isTwoMonthsBefore } = useForecastEditingPeriod()

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const materialStore = useMaterialStore()
const { updateMaterials } = materialStore
const { materials, validationMaterials } = storeToRefs(materialStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  const requiredResult = validateRequiredData(materials.value)
  if (!requiredResult.isValid) {
    showError(
      `金額を入力してください: ${requiredResult.errors.join(', ')}`,
      5000
    )
    return
  }

  const amountConsistencyResult = validateAmountConsistency(materials.value)
  if (!amountConsistencyResult.isValid) {
    showError(`${amountConsistencyResult.errors}`, 5000)
    return
  }

  try {
    isSubmitting.value = true

    await updateMaterials(materials.value.id)
    showSuccess('原材料情報を更新しました')
  } catch (err) {
    handleApiError(err, '原材料情報の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <div class="mb-4">
    <v-alert
      v-if="isTwoMonthsBefore(materials.recordingDate)"
      type="warning"
      variant="tonal"
    >
      閲覧のみのデータです。
    </v-alert>
  </div>
  <UiMaterialsForm
    v-model="materials"
    :no-editable="isTwoMonthsBefore(materials.recordingDate)"
    :disabled="validationMaterials"
    @submit="onSubmit"
  />
</template>
