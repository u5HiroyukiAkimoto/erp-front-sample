<script setup lang="ts">
import { REPORTS_EDIT_TABLE_HEADERS } from '@/constants/reports/edit/table'
import type { ReportsEditData } from '@/stores/reports/edit/types'
type Props = {
  items: ReportsEditData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table :items :loading :headers="REPORTS_EDIT_TABLE_HEADERS">
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.status`]="{ item }">
      <v-chip
        :color="item.status === '完成' ? 'success' : 'error'"
        size="small"
        class="text-capitalize"
      >
        {{ item.status }}
      </v-chip>
    </template>

    <template #[`item.salesAmount`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.salesAmount.toLocaleString()
      }}</span>
    </template>

    <template #[`item.subcontractingCostMonthly`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.subcontractingCostMonthly.toLocaleString()
      }}</span>
    </template>

    <template #[`item.subcontractingCostCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.subcontractingCostCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.subcontractingCostUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.subcontractingCostUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCostMonthly`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCostMonthly.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCostCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCostCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCostUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCostUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.profitMargin`]="{ item }">
      <span class="text-nowrap text-right block">{{
        `${(item.profitMargin * 100).toFixed(2)}%`
      }}</span>
    </template>
  </v-data-table>
</template>
