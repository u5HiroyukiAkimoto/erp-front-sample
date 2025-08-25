<script setup lang="ts">
import type { Materials } from '@/stores/forecast/types'
import { initialMaterialsFormData } from '@/stores/forecast/edit'

const materials = defineModel<Materials>({
  default: {
    ...initialMaterialsFormData,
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
          v-model="materials.beginningInventory"
          append-text="円"
          label="月初材料棚卸高"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="materials.purchased"
          append-text="円"
          label="材料仕入"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowTextField
          v-model="materials.purchasedForInventory"
          :required="true"
          label="在庫分材料購入分"
          tooltip="在庫分材料購入分を入力"
          append-text="円"
          placeholder="例: 123"
          class="lg:border-l lg:border-r border-t"
        />

        <UiFormRowDisplay
          v-model="materials.unpaidOutsourcing"
          append-text="円"
          label="未払外注費"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowTextField
          v-model="materials.endingInventory"
          :required="true"
          label="月末材料棚卸高"
          tooltip="月末材料棚卸高を入力"
          append-text="円"
          placeholder="例: 123"
          class="lg:border-l lg:border-r border-t"
        />
        <UiFormRowDisplay
          v-model="materials.incurredOutsourcingThisMonth"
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
