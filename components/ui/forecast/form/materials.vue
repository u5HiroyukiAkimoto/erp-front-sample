<script setup lang="ts">
import type { ForecastData } from '@/stores/forecast/types'
import { initialForecastFormData } from '@/stores/forecast/edit'

const formData = defineModel<ForecastData>({
  default: {
    ...initialForecastFormData,
  },
})
</script>

<template>
  <v-card flat tile>
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2"> 原材料 </span>
      </v-card-title>
      <div class="flex-col lg:grid lg:grid-cols-1">
        <UiFormRowDisplay
          v-model="formData.material.beginningInventory"
          append-text="円"
          label="月初材料棚卸高"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.material.purchased"
          append-text="円"
          label="材料仕入（現場）"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowTextField
          v-model="formData.material.purchasedForInventory"
          :required="true"
          label="材料仕入（在庫/バルク）"
          tooltip="材料仕入（在庫/バルク）を入力"
          append-text="円"
          placeholder="例: 123"
          class="lg:border-l lg:border-r border-t"
        />

        <UiFormRowDisplay
          v-model="formData.material.unpaidOutsourcing"
          append-text="円"
          label="未払 材料費"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowTextField
          v-model="formData.material.endingInventory"
          :required="true"
          label="月末材料棚卸高"
          tooltip="月末材料棚卸高を入力"
          append-text="円"
          placeholder="例: 123"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.material.incurredOutsourcingThisMonth"
          append-text="円"
          label="当月発生 材料費"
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
