<script setup lang="ts">
import type { MaterialData } from '@/stores/materials/types'
import { initialMaterialFormData } from '~/stores/materials'

const formData = defineModel<MaterialData>({
  default: {
    ...initialMaterialFormData,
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
          v-model="formData.startAmount"
          label="月初材料棚卸高"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.debitsAmount"
          label="材料仕入（現場）"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.stockAmount"
          label="材料仕入（在庫/バルク）"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.unpaidAmount"
          label="未計上材 材料費"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.endAmount"
          label="月末材料棚卸高"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="formData.summaryAmount"
          label="当月出庫材 材料費"
          class="lg:border-l lg:border-r border-t border-b"
        />
      </div>
      <span
        v-if="formData.stockAmount === null && formData.endAmount === null"
        class="text-error text-sm"
      >
        ※原材料情報が未登録状態です
      </span>
    </v-card-item>
  </v-card>
</template>

<style scoped>
:deep(.v-card-item) {
  @apply !p-0;
}
</style>
