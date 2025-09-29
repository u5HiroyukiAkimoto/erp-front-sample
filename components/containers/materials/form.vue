<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const { validateRequiredData, validateAmountConsistency } =
  useMaterialValidation()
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

const isTwoMonthsBefore = computed(() => {
  if (!materials.value?.recordingDate) return false

  // recordingDateのYYYY-MM部分だけ取り出す
  const [yearStr, monthStr] = materials.value.recordingDate.split('-')
  const recordYear = Number(yearStr)
  const recordMonth = Number(monthStr)

  // 現在の年月
  const now = new Date()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth() + 1 // getMonthは0始まりなので+1

  // 差分を計算（年も考慮して月単位に直す）
  const nowYearMonth = nowYear * 12 + nowMonth
  const recordYearMonth = recordYear * 12 + recordMonth

  return nowYearMonth - recordYearMonth >= 2
})
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <div class="mb-4">
    <v-alert v-if="isTwoMonthsBefore" type="warning" variant="tonal">
      閲覧のみのデータです。
    </v-alert>
  </div>
  <UiMaterialsForm
    v-model="materials"
    :no-editable="isTwoMonthsBefore"
    :disabled="validationMaterials"
    @submit="onSubmit"
  />
</template>
