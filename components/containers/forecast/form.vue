<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateForecastData } = useForecastValidation()
const { isTwoMonthsBefore } = useForecastEditingPeriod()

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const {
  updateForecastsCost,
  createForecastsAdjustment,
  updateForecastsAdjustment,
} = forecastStore
const { costs, outsourcings, adjustments, validationCosts } =
  storeToRefs(forecastStore)

const materialStore = useMaterialStore()
const { materials } = storeToRefs(materialStore)

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  const validationCostResult = validateForecastData(costs.value)
  if (!validationCostResult.isValid) {
    showError(
      `金額を入力してください: ${validationCostResult.errors.join(', ')}`,
      5000
    )
    return
  }

  try {
    isSubmitting.value = true
    console.log(adjustments.value.id)
    await Promise.all([
      adjustments.value.id > 0
        ? updateForecastsAdjustment(adjustments.value.id)
        : createForecastsAdjustment(costs.value.departmentId), // department id
      updateForecastsCost(costs.value.id),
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
  <UiLoading :is-fetching="apiFetching" />
  <form @submit.prevent="onSubmit">
    <div class="mb-4">
      <v-alert
        v-if="isTwoMonthsBefore(costs.recordingDate)"
        type="warning"
        variant="tonal"
      >
        閲覧のみのデータです。
      </v-alert>
    </div>

    <div class="mb-6">
      <UiForecastFormCosts
        v-model="costs"
        :no-editable="isTwoMonthsBefore(costs.recordingDate)"
        :loading="apiFetching"
      />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <div class="mb-6">
        <UiForecastFormMaterials v-model="materials" />
      </div>

      <div class="mb-6">
        <div class="mb-6">
          <UiForecastFormOutsourcings v-model="outsourcings" />
        </div>
        <UiForecastFormAdjustment v-model="adjustments" />
      </div>
    </div>
  </form>

  <div
    v-if="!isTwoMonthsBefore(costs.recordingDate)"
    class="lg:col-span-2 flex gap-10 my-10 justify-center"
  >
    <v-btn
      :disabled="validationCosts || apiFetching"
      color="primaryDark"
      type="submit"
      @click="onSubmit"
    >
      連絡表を更新する
    </v-btn>
  </div>
</template>
