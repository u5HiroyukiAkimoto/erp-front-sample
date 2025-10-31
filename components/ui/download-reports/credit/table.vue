<script setup lang="ts">
import { CREDIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportCreditData } from '@/stores/download-reports/types'
type Props = {
  items: DownloadReportCreditData[]
  loading: boolean
}

//const items = defineModel<DownloadReportCreditData>()

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatAmount, formatDate } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="CREDIT_TABLE_HEADERS"
    :items-per-page="-1"
    class="max-h-[650px]"
    multi-sort
    density="compact"
    hover
    fixed-header
  >
    <template #loading>
      <v-skeleton-loader type="table-row@5" />
    </template>

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>
    <template #[`item.companyName`]="{ item }">
      {{ formatTextOrDash(item.companyName) }}
    </template>
    <template #[`item.mtiBillingAmount`]="{ item }">
      {{ formatAmount(item.mtiBillingAmount) }}
    </template>
    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>
    <template #[`item.remarks`]="{ item }">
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
