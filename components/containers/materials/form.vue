<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateMaterialData } = useMaterialValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const materialStore = useMaterialStore()
const { updateMaterials } = materialStore
const { materials, validationMaterials } = storeToRefs(materialStore)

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
  <UiMaterialsForm
    v-model="materials"
    :disabled="validationMaterials"
    @submit="onSubmit"
  />
</template>
