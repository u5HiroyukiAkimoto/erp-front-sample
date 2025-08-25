<script setup lang="ts">
import type { ForecastData } from '@/stores/forecast/types'
const isNewPage = ref(false)
const fetching = ref(false)

// ダミーデータ
const forecasts: ForecastData = {
  beginningWip: {
    material: 1000,
    outsourcing: 1000,
    labor: 1000,
    expense: 1000,
    total: 1000,
  },
  monthlyIncurred: {
    material: 1000,
    outsourcing: 1000,
    labor: 1000,
    expense: 1000,
    total: 1000,
  },
  endingWip: {
    material: 1000,
    outsourcing: 1000,
    labor: 1000,
    expense: 1000,
    total: 1000,
  },
  monthlyCost: {
    material: 1000,
    outsourcing: 1000,
    labor: 1000,
    expense: 1000,
    total: 1000,
  },
  outsourcing: {
    paidThisMonth: 10000,
    unpaid: 10000,
    incurredThisMonth: 10000,
  },
  material: {
    beginningInventory: 10000,
    purchased: 10000,
    purchasedForInventory: 10000,
    unpaidOutsourcing: 10000,
    endingInventory: 10000,
    incurredOutsourcingThisMonth: 10000,
  },
}
const isSubmitting = ref(false)

const onSubmit = async () => {
  if (isSubmitting.value) return

  console.log('submit!')
}

const apiFetching = computed(() => fetching.value || isSubmitting.value)
</script>

<template>
  <form @submit="onSubmit">
    <UiLoading :is-fetching="apiFetching" />
    <div class="mb-6">
      <UiForecastFormIntegration v-model="forecasts" :loading="apiFetching" />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <UiForecastFormMaterials v-model="forecasts" />

      <UiForecastFormCosts v-model="forecasts" />
    </div>

    <div class="lg:col-span-2 flex gap-10 my-10 justify-center">
      <v-btn
        :color="isNewPage ? 'success' : 'primaryDark'"
        type="submit"
        @click="onSubmit"
      >
        {{ isNewPage ? '連絡表を作成する' : '連絡表を修正する' }}
      </v-btn>
    </div>
  </form>
</template>
