<script setup lang="ts">
import { CREDIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { ReportCreditData } from '@/stores/download-reports/types'
import { initialReportCreditData } from '@/stores/download-reports/credit/'

type Props = {
  loading: boolean
  noEditable?: boolean
}

const formData = defineModel<ReportCreditData>({
  default: {
    ...initialReportCreditData,
  },
})

const { loading, noEditable } = defineProps<Props>()
const { formatTextOrDash, formatAmount, formatDate } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items="formData.details"
    :loading="loading"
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

    <template #[`item.no`]="{ item }">
      {{ formatTextOrDash(item.no) }}
    </template>

    <template #[`item.departmentName`]="{ item }">
      {{ formatTextOrDash(item.departmentName) }}
    </template>

    <template #[`item.supplierName`]="{ item }">
      {{ formatTextOrDash(item.supplierName) }}
    </template>

    <template #[`item.amountWithTax`]="{ item }">
      <v-number-input
        v-if="!noEditable"
        v-model.number="item.amountWithTax"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right min-w-[120px]"
      />
      <template v-else>{{ formatAmount(item.amountWithTax) }}</template>
    </template>

    <template #[`item.expectedCreditDate`]="{ item }">
      {{ formatDate(item.expectedCreditDate) }}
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
          colspan="3"
          class="text-right px-4 py-2 text-base border-x border-gray-300"
        >
          合計
        </td>

        <td
          class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
        >
          {{ formatAmount(formData.summary.amountWithTax) }}
        </td>

        <td colspan="2" class="border-r border-gray-300" />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped></style>
