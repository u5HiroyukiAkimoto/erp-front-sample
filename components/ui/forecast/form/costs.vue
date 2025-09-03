<script setup lang="ts">
import type { CostData } from '@/stores/forecast/types'
import { initialCostFormData } from '@/stores/forecast/'

const costs = defineModel<CostData>({
  default: {
    ...initialCostFormData,
  },
})
</script>

<template>
  <div class="border !border-gray">
    <div class="bg-gray-200 px-4 pt-4">
      <v-row dense>
        <v-col cols="2" />
        <v-col cols="2" align="center"> 材料費 </v-col>
        <v-col cols="2" align="center"> 外注費 </v-col>
        <v-col cols="2" align="center"> 労務費</v-col>
        <v-col cols="2" align="center"> 経費 </v-col>
        <v-col cols="2" align="center"> 合計 </v-col>
      </v-row>
      <v-divider class="mt-2" />
    </div>
    <div class="overflow-hidden">
      <!-- 月初仕掛工事高 -->
      <v-row align="center">
        <v-col cols="2">
          <div class="text-sm text-right">月初仕掛工事高</div>
        </v-col>

        <!-- 材料費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.materialStartWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingStartWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.laborStartWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.expensesStartWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalStartWip.toLocaleString() }}円
          </div>
        </v-col>
      </v-row>

      <!-- 当月発生額 -->
      <v-row align="center">
        <v-col cols="2">
          <div class="text-sm text-right">当月発生額</div>
        </v-col>

        <!-- 材料費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.materialCost.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingCost.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-model="costs.laborCost"
              color="primaryDark"
              type="number"
              :min="0"
              hide-details
              suffix="円"
            />
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-model="costs.expensesCost"
              color="primaryDark"
              type="number"
              :min="0"
              hide-details
              suffix="円"
            />
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalCost.toLocaleString() }}円
          </div>
        </v-col>
      </v-row>

      <!-- 月末仕掛工事高 -->
      <v-row align="center">
        <v-col cols="2">
          <div class="text-sm text-right">月末仕掛工事高</div>
        </v-col>

        <!-- 材料費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.materialEndWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingEndWip.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              color="primaryDark"
              v-model="costs.laborEndWip"
              type="number"
              :min="0"
              hide-details
              suffix="円"
            />
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              color="primaryDark"
              v-model="costs.expensesEndWip"
              type="number"
              :min="0"
              hide-details
              suffix="円"
            />
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalEndWip.toLocaleString() }}円
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-1 border-gray opacity-100" />

      <!-- 当月原価 -->
      <v-row align="center">
        <v-col cols="2">
          <div class="text-sm text-right">当月原価</div>
        </v-col>

        <!-- 材料費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.materialCostSummary.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.outsourcingCostSummary.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.laborCostSummary.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.expensesCostSummary.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalCostSummary.toLocaleString() }}円
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<style scoped>
:deep(.v-row) {
  @apply !m-0;
}
</style>
