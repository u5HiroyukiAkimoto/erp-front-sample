<script setup lang="ts">
// import type { ForecastData } from '@/stores/forecast/types'

const { handleApiError } = useApiErrorHandling()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const fetching = ref(false)
const isSubmitting = ref(false)

const forecastStore = useForecastStore()
const { costs, materials, outsourcings, updateForecasts } = forecastStore

const onSubmit = async () => {
  if (isSubmitting.value) return

  try {
    isSubmitting.value = true

    await updateForecasts(costs!.id, materials!.id)
    showSuccess('原価予測を更新しました')
  } catch (err) {
    handleApiError(err, '原価予測の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <form @submit="onSubmit">
    <UiLoading :is-fetching="apiFetching" />
    <div class="mb-6">
      <UiForecastFormCosts v-model="costs" :loading="apiFetching" />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <UiForecastFormMaterials v-model="materials" />

      <UiForecastFormOutsourcings v-model="outsourcings" />
    </div>

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn color="primaryDark" type="submit" @click="onSubmit">
        連絡表を更新する
      </v-btn>
    </div>
  </form>
</template>
