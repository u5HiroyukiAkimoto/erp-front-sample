<script setup lang="ts">
import type { CostData } from '@/stores/forecast/types'
import { initialCostFormData } from '@/stores/forecast/'

const props = defineProps<{
  noEditable?: boolean
}>()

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
            {{ costs.materialStartWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingStartWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.laborStartWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.expensesStartWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalStartWip.toLocaleString() }}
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
            {{ costs.materialCost.toLocaleString() }}
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingCost.toLocaleString() }}
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-if="!props.noEditable"
              v-model="costs.laborCost"
              color="primaryDark"
              :readonly="props.noEditable"
              type="number"
              :min="0"
              hide-details
            />
            <template v-else>{{ costs.laborCost }}</template>
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-if="!props.noEditable"
              v-model="costs.expensesCost"
              color="primaryDark"
              :readonly="props.noEditable"
              type="number"
              :min="0"
              hide-details
            />
            <template v-else>{{ costs.expensesCost }}</template>
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalCost.toLocaleString() }}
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
            {{ costs.materialEndWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-sm text-right">
            {{ costs.outsourcingEndWip.toLocaleString() }}
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-if="!props.noEditable"
              v-model="costs.laborEndWip"
              color="primaryDark"
              :readonly="props.noEditable"
              type="number"
              :min="0"
              hide-details
            />
            <template v-else>{{ costs.laborEndWip }}</template>
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-sm text-right bg-white">
            <v-text-field
              v-if="!props.noEditable"
              v-model="costs.expensesEndWip"
              color="primaryDark"
              :readonly="props.noEditable"
              type="number"
              :min="0"
              hide-details
            />
            <template v-else>{{ costs.expensesEndWip }}</template>
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalEndWip.toLocaleString() }}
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
            {{ costs.materialCostSummary.toLocaleString() }}
          </div>
        </v-col>

        <!-- 外注費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.outsourcingCostSummary.toLocaleString() }}
          </div>
        </v-col>

        <!-- 労務費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.laborCostSummary.toLocaleString() }}
          </div>
        </v-col>

        <!-- 経費 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.expensesCostSummary.toLocaleString() }}
          </div>
        </v-col>

        <!-- 合計 -->
        <v-col cols="2">
          <div class="text-right font-bold">
            {{ costs.totalCostSummary.toLocaleString() }}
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
