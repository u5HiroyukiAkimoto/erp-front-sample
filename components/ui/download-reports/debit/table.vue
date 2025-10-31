<script setup lang="ts">
import { DEBIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportDebitData } from '@/stores/download-reports/types'

type Props = {
  items: DownloadReportDebitData[]
  loading: boolean
}

const props = defineProps<Props>()
const { formatTextOrDash, formatBooleanCircle, formatAmount } =
  useTableFormatters()

// --- 合計を計算 ---
const calcSum = (key: keyof DownloadReportDebitData) => {
  return props.items.reduce((sum, i) => sum + (Number(i[key]) || 0), 0)
}
</script>

<template>
  <v-data-table
    :items="props.items"
    :loading="props.loading"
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

    <!-- 項番 -->
    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>

    <!-- 相互扶助 -->
    <template #[`item.isMutualAid`]="{ item }">
      {{ formatBooleanCircle(item.isMutualAid) }}
    </template>

    <!-- 科目 -->
    <template #[`item.category`]="{ item }">
      {{ formatTextOrDash(item.category) }}
    </template>

    <!-- 支払先 -->
    <template #[`item.payee`]="{ item }">
      {{ formatTextOrDash(item.payee) }}
    </template>

    <!-- 請求金額（税込） -->
    <template #[`item.billingAmount`]="{ item }">
      {{ formatAmount(item.billingAmount) }}
    </template>

    <!-- 税抜金額 -->
    <template #[`item.offsetAmount`]="{ item }">
      {{ formatAmount(item.offsetAmount) }}
    </template>

    <!-- 互助会費 -->
    <template #[`item.mutualAidFee`]="{ item }">
      <v-text-field
        v-model.number="item.mutualAidFee"
        type="number"
        variant="outlined"
        density="compact"
        hide-details
        class="text-right w-[120px]"
      />
    </template>

    <!-- 差引金額 -->
    <template #[`item.netAmount`]="{ item }">
      <v-text-field
        v-model.number="item.netAmount"
        type="number"
        variant="outlined"
        density="compact"
        hide-details
        class="text-right w-[120px]"
      />
    </template>

    <!-- 支払期日 -->
    <template #[`item.accountType`]="{ item }">
      {{ formatTextOrDash(item.paymentDueDate) }}
    </template>

    <!-- 備考 -->
    <template #[`item.remarks`]="{ item }">
      <v-text-field
        v-model="item.remarks"
        variant="outlined"
        density="compact"
        hide-details
        class="w-[200px]"
        placeholder="備考を入力"
      />
    </template>

    <template #tfoot>
      <tr
        class="footer-row border-t border-b border-gray-400 bg-gray-50 font-bold"
      >
        <td colspan="4" class="text-right pr-6 align-middle text-base">合計</td>

        <td class="text-right pr-6 min-w-[140px] text-base">
          {{ formatAmount(calcSum('billingAmount')) }}
        </td>

        <td class="text-right pr-6 min-w-[140px] text-base">
          {{ formatAmount(calcSum('offsetAmount')) }}
        </td>

        <td class="text-right pr-6 min-w-[120px] text-base">
          {{ formatAmount(calcSum('mutualAidFee')) }}
        </td>

        <td class="text-right pr-6 min-w-[140px] text-base">
          {{ formatAmount(calcSum('netAmount')) }}
        </td>

        <td colspan="2" />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped>
:deep(tfoot .footer-row) {
  height: 60px;
  padding-top: 12px;
  padding-bottom: 12px;
  background-color: #f9fafb;
  font-weight: 600;
  font-size: 1rem;
}
:deep(tfoot td) {
  vertical-align: middle !important;
}
</style>
