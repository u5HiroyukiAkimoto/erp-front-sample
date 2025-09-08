<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateMaterialData } = useForecastValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const { updateForecastsMaterial } = forecastStore
const { materials } = storeToRefs(forecastStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  const validationMaterialResult = validateMaterialData(materials.value)
  if (!validationMaterialResult.isValid) {
    const errorItem = [...validationMaterialResult.errors].join(', ')
    showError(`金額を入力してください: ${errorItem}`, 5000)
    return
  }

  try {
    isSubmitting.value = true

    await Promise.all([updateForecastsMaterial(materials.value.id)])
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
    <UiForecastFormMaterials v-model="materials" />
    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn :disabled="apiFetching" color="primaryDark" type="submit">
        連絡表を更新する
      </v-btn>
    </div>
  </form>
</template>
