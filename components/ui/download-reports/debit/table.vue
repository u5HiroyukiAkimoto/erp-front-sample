<script setup lang="ts">
import { DEBIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportDebitData } from '@/stores/download-reports/types'

type Props = {
  loading: boolean
}

const formData = defineModel<DownloadReportDebitData[]>({
  default: [
    {
      itemNum: 0,
      isMutualAid: true,
      category: '',
      payee: '',
      billingAmount: 0,
      offsetAmount: 0,
      mutualAidFee: 0,
      netAmount: 0,
      paymentDueDate: '',
      remarks: '',
    },
  ],
})

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items="formData"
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
      <v-number-input
        v-model.number="item.mutualAidFee"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right w-[120px]"
      />
    </template>

    <template #[`item.netAmount`]="{ item }">
      <v-number-input
        v-model.number="item.netAmount"
        type="number"
        variant="outlined"
        density="compact"
        control-variant="hidden"
        color="primaryDark"
        bg-color="white"
        hide-details
        class="text-right w-[120px]"
      />
    </template>

    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatTextOrDash(item.paymentDueDate) }}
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
          colspan="4"
          class="text-right px-4 py-2 text-base border-x border-gray-300"
        >
          合計
        </td>

        <td
          class="text-right px-4 py-2 min-w-[140px] text-base border-r border-gray-300"
        >
          22222
        </td>

        <td
          class="text-right px-4 py-2 min-w-[140px] text-base border-r border-gray-300"
        >
          22222
        </td>

        <td
          class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
        >
          22222
        </td>

        <td class="text-right px-4 py-2 min-w-[140px] text-base">22222</td>

        <td colspan="2" class="border-r border-gray-300" />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped></style>
