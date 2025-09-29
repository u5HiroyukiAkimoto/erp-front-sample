<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateForecastData } = useForecastValidation()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const { updateForecastsCost } = forecastStore
const { costs, outsourcings, validationCosts } = storeToRefs(forecastStore)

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

    await updateForecastsCost(costs.value.id)
    showSuccess('原価予測を更新しました')
  } catch (err) {
    handleApiError(err, '原価予測の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const isTwoMonthsBefore = computed(() => {
  if (!costs.value?.recordingDate) return false

  // recordingDateのYYYY-MM部分だけ取り出す
  const [yearStr, monthStr] = costs.value.recordingDate.split('-')
  const recordYear = Number(yearStr)
  const recordMonth = Number(monthStr)

  // 現在の年月
  const now = new Date()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth() + 1 // getMonthは0始まりなので+1

  // 差分を計算（年も考慮して月単位に直す）
  const nowYearMonth = nowYear * 12 + nowMonth
  const recordYearMonth = recordYear * 12 + recordMonth

  console.log(nowYearMonth)
  console.log(recordYearMonth)
  console.log(nowYearMonth - recordYearMonth)

  return nowYearMonth - recordYearMonth >= 2
})
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <form @submit.prevent="onSubmit">
    <div class="mb-4">
      <v-alert v-if="isTwoMonthsBefore" type="warning" variant="tonal">
        閲覧のみのデータです。
      </v-alert>
    </div>

    <div class="mb-6">
      <UiForecastFormCosts
        v-model="costs"
        :no-editable="isTwoMonthsBefore"
        :loading="apiFetching"
      />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <div class="mb-6">
        <UiForecastFormMaterials v-model="materials" />
      </div>

      <div class="mb-6">
        <UiForecastFormOutsourcings v-model="outsourcings" />
      </div>
    </div>
  </form>

  <div
    v-if="!isTwoMonthsBefore"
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
