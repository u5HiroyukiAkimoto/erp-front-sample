<script setup lang="ts">
import { CREDIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportCreditData } from '@/stores/download-reports/types'

type Props = {
  loading: boolean
}

const formData = defineModel<DownloadReportCreditData[]>({
  default: [
    {
      itemNum: 0,
      companyName: '',
      mtiBillingAmount: 0,
      paymentDueDate: '0',
      remarks: '',
    },
  ],
})

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatDate } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items="formData"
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

    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>

    <template #[`item.companyName`]="{ item }">
      {{ formatTextOrDash(item.companyName) }}
    </template>

    <template #[`item.mtiBillingAmount`]="{ item }">
      <v-number-input
        v-model.number="item.mtiBillingAmount"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right min-w-[120px]"
      />
    </template>

    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>

    <template #[`item.remarks`]="{ item }">
      <v-text-field
        v-model="item.remarks"
        variant="outlined"
        density="compact"
        hide-details
        class="min-w-[200px]"
        placeholder="備考を入力"
      />
    </template>

    <template #tfoot>
      <tr
        class="footer-row border-t border-b border-gray-300 bg-gray-50 font-bold"
      >
        <td
          colspan="2"
          class="text-right px-4 py-2 text-base border-x border-gray-300"
        >
          合計
        </td>

        <td
          class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
        >
          22222
        </td>

        <td colspan="2" class="border-r border-gray-300" />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped></style>
