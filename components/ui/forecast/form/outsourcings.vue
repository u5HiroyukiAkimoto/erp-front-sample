<script setup lang="ts">
import type { OutsourcingData } from '@/stores/forecast/types'
import { initialOutsourcingFormData } from '@/stores/forecast/'

const formData = defineModel<OutsourcingData>({
  default: {
    ...initialOutsourcingFormData,
  },
})
</script>

<template>
  <v-card flat tile>
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2"> 外注費 </span>
      </v-card-title>
      <div class="flex-col lg:grid lg:grid-cols-1">
        <UiFormRowDisplay
          v-model="formData.debitsAmount"
          append-text="円"
          label="今月支払外注費"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.unpaidAmount"
          append-text="円"
          label="未払外注費"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.summaryAmount"
          append-text="円"
          label="当月発生外注費"
          class="lg:border-l lg:border-r border-t border-b"
        />
      </div>
    </v-card-item>
  </v-card>
</template>

<style scoped>
:deep(.v-card-item) {
  @apply !p-0;
}
</style>
