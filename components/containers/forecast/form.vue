<script setup lang="ts">
import type { ForecastData } from '@/stores/forecast/types'
const isNewPage = ref(false)
const fetching = ref(false)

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
