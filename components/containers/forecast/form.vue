<script setup lang="ts">
import {
  initialCostFormData,
  initialMaterialFormData,
} from '@/stores/forecast/'

const { handleApiError } = useApiErrorHandling()
const { validateCostData, validateMaterialData } = useForecastValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const { updateForecastsCost, updateForecastsMaterial } = forecastStore
const { costs, materials, outsourcings } = storeToRefs(forecastStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

// 初期データとの差分チェック
const isFormChanged = computed(() => {
  return (
    costs.value.laborCost !== initialCostFormData.laborCost ||
    costs.value.expensesCost !== initialCostFormData.expensesCost ||
    costs.value.laborEndWip !== initialCostFormData.laborEndWip ||
    costs.value.expensesEndWip !== initialCostFormData.expensesEndWip ||
    materials.value.stockAmount !== initialMaterialFormData.stockAmount ||
    materials.value.endAmount !== initialMaterialFormData.endAmount
  )
})

const onSubmit = async () => {
  const validationCostResult = validateCostData(costs.value)
  const validationMaterialResult = validateMaterialData(materials.value)
  if (!validationCostResult.isValid || !validationMaterialResult.isValid) {
    const errorItem = [
      ...validationCostResult.errors,
      ...validationMaterialResult.errors,
    ].join(', ')
    showError(`金額を入力してください: ${errorItem}`, 5000)
    return
  }

  try {
    isSubmitting.value = true

    await Promise.all([
      updateForecastsCost(costs.value.id),
      updateForecastsMaterial(materials.value.id),
    ])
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
      <UiForecastFormMaterials v-model="materials" />

      <UiForecastFormOutsourcings v-model="outsourcings" />
    </div>

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn :disabled="isFormChanged" color="primaryDark" type="submit">
        連絡表を更新する
      </v-btn>
    </div>
  </form>
</template>
