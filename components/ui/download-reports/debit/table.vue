<script setup lang="ts">
import { DEBIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportDebitData } from '@/stores/download-reports/types'
type Props = {
  items: DownloadReportDebitData[]
  loading: boolean
}

//const items = defineModel<DownloadReportDebitData>()

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="DEBIT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>
    <template #[`item.isMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.isMutualAid) }}
    </template>
    <template #[`item.category`]="{ item }">
      {{ formatTextOrDash(item.category) }}
    </template>
    <template #[`item.payee`]="{ item }">
      {{ formatTextOrDash(item.payee) }}
    </template>
    <template #[`item.billingAmount`]="{ item }">
      {{ formatTextOrDash(item.billingAmount) }}
    </template>
    <template #[`item.offsetAmount`]="{ item }">
      {{ formatTextOrDash(item.offsetAmount) }}
    </template>
    <template #[`item.mutualAidFee`]="{ item }">
      {{ formatTextOrDash(item.mutualAidFee) }}
    </template>
    <template #[`item.netAmount`]="{ item }">
      {{ formatTextOrDash(item.netAmount) }}
    </template>
    <template #[`item.accountType`]="{ item }">
      {{ formatTextOrDash(item.paymentDueDate) }}
    </template>
    <template #[`item.accountNumber`]="{ item }">
      {{ formatTextOrDash(item.remarks) }}
    </template>

    <!-- <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/suppliers/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template> -->
  </v-data-table>
</template>
