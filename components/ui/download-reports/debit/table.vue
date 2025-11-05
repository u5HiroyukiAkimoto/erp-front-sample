<script setup lang="ts">
import { DEBIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { ReportDebitData } from '@/stores/download-reports/types'

type Props = {
  loading: boolean
}

const formData = defineModel<ReportDebitData>({
  default: {
    createdAt: '',
    summary: {
      amountWithTax: 0,
      offsetAmount: 0,
      mutualAidAmount: 0,
      subtractedAmount: 0,
    },
    details: [
      {
        id: 0,
        no: 0,
        hasMutualAid: true,
        categoryId: 0,
        categoryName: '',
        supplierId: 0,
        supplierCode: 0,
        supplierName: '',
        amountWithTax: 0,
        offsetAmount: null,
        mutualAidAmount: null,
        subtractedAmount: 0,
        expectedDebitDate: '',
        remarks: '',
      },
    ],
  },
})

const { loading } = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle } = useTableFormatters()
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
    <template #[`item.categoryName`]="{ item }">
      {{ formatTextOrDash(item.categoryName) }}
    </template>
    <template #[`item.supplierName`]="{ item }">
      {{ formatTextOrDash(item.supplierName) }}
    </template>
    <template #[`item.amountWithTax`]="{ item }">
      {{ formatTextOrDash(item.amountWithTax) }}
    </template>
    <template #[`item.offsetAmount`]="{ item }">
      <v-number-input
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
    </template>

    <template #[`item.mutualAidAmount`]="{ item }">
      <v-number-input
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
    </template>

    <template #[`item.subtractedAmount`]="{ item }">
      {{ formatTextOrDash(item.subtractedAmount) }}
    </template>

    <template #[`item.expectedDebitDate`]="{ item }">
      {{ formatTextOrDash(item.expectedDebitDate) }}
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
          {{ formData.summary.amountWithTax }}
        </td>

        <td
          class="text-right px-4 py-2 min-w-[140px] text-base border-r border-gray-300"
        >
          {{ formData.summary.offsetAmount }}
        </td>

        <td
          class="text-right px-4 py-2 min-w-[120px] text-base border-r border-gray-300"
        >
          {{ formData.summary.mutualAidAmount }}
        </td>

        <td class="text-right px-4 py-2 min-w-[140px] text-base">
          {{ formData.summary.subtractedAmount }}
        </td>

        <td colspan="2" class="border-r border-gray-300" />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped></style>
