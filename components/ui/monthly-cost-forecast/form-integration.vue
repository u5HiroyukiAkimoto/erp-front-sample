<script setup lang="ts">
import type { WorkInProgressCosts } from '@/components/containers/monthly-cost-forecast/form.vue'

const costs = defineModel<WorkInProgressCosts>({
  default: {
    beginningWip: {
      material: 0,
      outsourcing: 0,
      labor: 0,
      expense: 0,
      total: 0,
    },
    monthlyIncurred: {
      material: 0,
      outsourcing: 0,
      labor: 0,
      expense: 0,
      total: 0,
    },
    endingWip: {
      material: 0,
      outsourcing: 0,
      labor: 0,
      expense: 0,
      total: 0,
    },
    monthlyCost: {
      material: 0,
      outsourcing: 0,
      labor: 0,
      expense: 0,
      total: 0,
    },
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
            {{ costs.beginningWip.material.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.beginningWip.outsourcing.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.beginningWip.labor.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.beginningWip.expense.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.beginningWip.total.toLocaleString() }}円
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
            {{ costs.monthlyIncurred.material.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.monthlyIncurred.outsourcing.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div
            class="text-sm text-right"
            :class="costs.monthlyIncurred.labor ? 'bg-white' : 'bg-gray-50'"
          >
            <template v-if="costs.monthlyIncurred.labor">
              <v-text-field
                color="primaryDark"
                :model-value="costs.monthlyIncurred.labor"
                type="number"
                :min="0"
                hide-details
                suffix="円"
              />
            </template>
            <template v-else>
              {{ costs.monthlyIncurred.labor.toLocaleString() }}円
            </template>
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div
            class="text-sm text-right"
            :class="costs.monthlyIncurred.expense ? 'bg-white' : 'bg-gray-50'"
          >
            <template v-if="costs.monthlyIncurred.expense">
              <v-text-field
                color="primaryDark"
                :model-value="costs.monthlyIncurred.expense"
                type="number"
                :min="0"
                hide-details
                suffix="円"
              />
            </template>
            <template v-else>
              {{ costs.monthlyIncurred.expense.toLocaleString() }}円
            </template>
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.monthlyIncurred.total.toLocaleString() }}円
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
            {{ costs.endingWip.material.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.endingWip.outsourcing.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div
            class="text-sm text-right"
            :class="costs.endingWip.labor ? 'bg-white' : 'bg-gray-50'"
          >
            <template v-if="costs.endingWip.labor">
              <v-text-field
                color="primaryDark"
                :model-value="costs.endingWip.labor"
                type="number"
                :min="0"
                hide-details
                suffix="円"
              />
            </template>
            <template v-else>
              {{ costs.endingWip.labor.toLocaleString() }}円
            </template>
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div
            class="text-sm text-right"
            :class="costs.endingWip.expense ? 'bg-white' : 'bg-gray-50'"
          >
            <template v-if="costs.endingWip.expense">
              <v-text-field
                color="primaryDark"
                :model-value="costs.endingWip.expense"
                type="number"
                :min="0"
                hide-details
                suffix="円"
              />
            </template>
            <template v-else>
              {{ costs.endingWip.expense.toLocaleString() }}円
            </template>
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.endingWip.total.toLocaleString() }}円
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
            {{ costs.monthlyCost.material.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.monthlyCost.outsourcing.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.monthlyCost.labor.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.monthlyCost.expense.toLocaleString() }}円
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.monthlyCost.total.toLocaleString() }}円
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
