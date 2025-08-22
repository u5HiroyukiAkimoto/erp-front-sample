<script setup lang="ts">
const isNewPage = ref(false)
const fetching = ref(false)

type CostBreakdown = {
  material: number // 材料費
  outsourcing: number // 外注費
  labor: number // 労務費
  expense: number // 経費
  total: number // 合計
}

// 連絡表
export type WorkInProgressCosts = {
  beginningWip: CostBreakdown // 月初仕掛工事高
  monthlyIncurred: CostBreakdown // 当月発生額
  endingWip: CostBreakdown // 月末仕掛工事高
  monthlyCost: CostBreakdown // 当月原価
}

const costs: WorkInProgressCosts = {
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
}

// 外注費
export type OutsourcingCosts = {
  paidThisMonth: number // 今月支払外注費
  unpaid: number // 未払外注費
  incurredThisMonth: number // 当月発生外注費
}

const outsourcingCosts: OutsourcingCosts = {
  paidThisMonth: 10000,
  unpaid: 10000,
  incurredThisMonth: 10000,
}

// 原材料
export type Materials = {
  beginningInventory: number // 月初材料棚卸高
  purchased: number // 材料仕入
  unpaidOutsourcing: number // 未払外注費（もし原材料に紐付くならここに）
  endingInventory: number // 月末材料棚卸高
  incurredOutsourcingThisMonth: number // 当月発生外注費
}

const materials: Materials = {
  beginningInventory: 10000,
  purchased: 10000,
  unpaidOutsourcing: 10000,
  endingInventory: 10000,
  incurredOutsourcingThisMonth: 10000,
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
      <UiMonthlyCostForecastFormIntegration
        v-model="costs"
        :loading="apiFetching"
      />
    </div>

    <div class="flex-col lg:grid lg:grid-cols-2 gap-10">
      <UiMonthlyCostForecastFormMaterials v-model="materials" />

      <UiMonthlyCostForecastFormCosts v-model="outsourcingCosts" />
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
