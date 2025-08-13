<script setup lang="ts">
import { REPORTS_EDIT_TABLE_HEADERS } from '@/constants/reports/edit/table'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'
import dayjs from 'dayjs'

type Props = {
  records: ConstructionFinancialData[]
  loading?: boolean
}

const { records, loading = false } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items="records"
    :loading="loading"
    :headers="REPORTS_EDIT_TABLE_HEADERS"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@1" />
    </template>

    <template #[`item.isDone`]="{ item }">
      <v-chip
        :color="item.isDone ? 'success' : 'warning'"
        size="small"
        class="text-capitalize"
      >
        {{ item.isDone ? '完了' : '未完了' }}
      </v-chip>
    </template>

    <template #[`item.salesAmount`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.salesAmount.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingCost`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingCost.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.outsourcingUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.outsourcingUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCost`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCost.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialCumulative`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialCumulative.toLocaleString()
      }}</span>
    </template>

    <template #[`item.materialUnpaid`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.materialUnpaid.toLocaleString()
      }}</span>
    </template>

    <template #[`item.profitMargin`]="{ item }">
      <span class="text-nowrap text-right block">{{
        item.profitMargin.toLocaleString()
      }}</span>
    </template>

    <template #[`item.recordingDate`]="{ item }">
      <span class="text-nowrap text-right block">{{
        dayjs(item.recordingDate).format('YYYY/MM')
      }}</span>
    </template>
  </v-data-table>
</template>
