<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateCostData } = useForecastValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const { updateForecastsCost } = forecastStore
const { costs, outsourcings, validationCosts } = storeToRefs(forecastStore)

const forecastMaterialStore = useForecastMaterialStore()
const { materials } = storeToRefs(forecastMaterialStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  const validationCostResult = validateCostData(costs.value)
  if (!validationCostResult.isValid) {
    showError(
      `金額を入力してください: ${validationCostResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isSubmitting.value = true

    await updateForecastsCost(costs.value.id)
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
    <div class="mb-6">
      <UiForecastFormCosts v-model="costs" :loading="apiFetching" />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <UiForecastFormMaterials v-model="materials" :is-show-only="true" />

      <UiForecastFormOutsourcings v-model="outsourcings" />
    </div>

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn
        :disabled="validationCosts || apiFetching"
        color="primaryDark"
        type="submit"
      >
        連絡表を更新する
      </v-btn>
    </div>
  </form>
</template>
