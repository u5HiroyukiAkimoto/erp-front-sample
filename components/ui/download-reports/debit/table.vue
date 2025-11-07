<script setup lang="ts">
import { DEBIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { ReportDebitData } from '@/stores/download-reports/types'
import { initialReportDebitData } from '~/stores/download-reports/debit'

type Props = {
  loading: boolean
  noEditable?: boolean
}

const formData = defineModel<ReportDebitData>({
  default: {
    ...initialReportDebitData,
  },
})

const { loading, noEditable } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle, formatAmount, formatDate } =
  useTableFormatters()
</script>

<template>
  <v-data-table
    :items="formData.details"
    :loading="loading"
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

    <template #[`item.no`]="{ item }">
      {{ formatTextOrDash(item.no) }}
    </template>
    <template #[`item.hasMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.hasMutualAid) }}
    </template>
    <template #[`item.departmentName`]="{ item }">
      {{ formatTextOrDash(item.departmentName) }}
    </template>
    <template #[`item.categoryName`]="{ item }">
      {{ formatTextOrDash(item.categoryName) }}
    </template>
    <template #[`item.supplierName`]="{ item }">
      {{ formatTextOrDash(item.supplierName) }}
    </template>
    <template #[`item.amountWithTax`]="{ item }">
      {{ formatAmount(item.amountWithTax) }}
    </template>
    <template #[`item.offsetAmount`]="{ item }">
      <v-number-input
        v-if="!noEditable"
        v-model.number="item.offsetAmount"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right"
      />
      <template v-else>{{ formatAmount(item.offsetAmount) }}</template>
    </template>

    <template #[`item.mutualAidAmount`]="{ item }">
      <v-number-input
        v-if="!noEditable"
        v-model.number="item.mutualAidAmount"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right"
      />
      <template v-else>{{ formatAmount(item.mutualAidAmount) }}</template>
    </template>

    <template #[`item.subtractedAmount`]="{ item }">
      {{ formatAmount(item.subtractedAmount) }}
    </template>

    <template #[`item.expectedDebitDate`]="{ item }">
      {{ formatDate(item.expectedDebitDate) }}
    </template>

    <template #[`item.remarks`]="{ item }">
      <v-text-field
        v-if="!noEditable"
        v-model="item.remarks"
        variant="outlined"
        density="compact"
        hide-details
        class="min-w-[200px]"
        placeholder="備考を入力"
      />
      <template v-else>{{ item.remarks }}</template>
    </template>

    <template #tfoot>
      <tr
        class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
      >
        <td
          colspan="5"
          class="text-right px-4 py-2 text-base border-x border-gray-300"
        >
          合計
        </td>

        <td
          class="text-right px-4 py-2 min-w-[140px] text-base border-r border-gray-300"
        >
          {{ formatAmount(formData.summary.amountWithTax) }}
        </td>

        <td
          class="text-right px-4 py-2 min-w-[140px] text-base border-r border-gray-300"
        >
          {{ formatAmount(formData.summary.offsetAmount) }}
        </td>

        <td
          class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
        >
          {{ formatAmount(formData.summary.mutualAidAmount) }}
        </td>

        <td class="text-right px-4 py-2 min-w-[140px] text-base">
          {{ formatAmount(formData.summary.subtractedAmount) }}
        </td>

        <td colspan="2" class="border-r border-gray-300" />
      </tr>
    </template>
  </v-data-table>
</template>

<style>
@media screen {
  .v-table__wrapper {
  }
  .v-table__wrapper table {
    width: 100%;
  }
}
</style>
