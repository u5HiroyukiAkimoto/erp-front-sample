<script setup lang="ts">
import { CREDIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportCreditData } from '@/stores/download-reports/types'

type Props = {
  items: DownloadReportCreditData[]
  loading: boolean
}

const props = defineProps<Props>()
const { formatTextOrDash, formatDate, formatAmount } = useTableFormatters()

// itemsを直接編集できるようにローカルコピーを作成
const localItems = ref<DownloadReportCreditData[]>(structuredClone(props.items))

// props → localItems 同期（親から変更が来たとき）
watch(
  () => props.items,
  (newVal) => {
    localItems.value = structuredClone(newVal)
  },
  { deep: true }
)

// localItems → props 同期（入力を親側に反映）
watch(
  localItems,
  (newVal) => {
    Object.assign(props.items, newVal)
  },
  { deep: true }
)

// ✅ 合計計算
const calcSum = (key: keyof DownloadReportCreditData) => {
  return localItems.value.reduce((sum, i) => sum + (Number(i[key]) || 0), 0)
}
</script>

<template>
  <v-data-table
    :items="localItems"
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

    <!-- 項番 -->
    <template #[`item.itemNum`]="{ item }">
      {{ formatTextOrDash(item.itemNum) }}
    </template>

    <!-- 入金先名 -->
    <template #[`item.companyName`]="{ item }">
      {{ formatTextOrDash(item.companyName) }}
    </template>

    <!-- ✅ 入力欄：請求金額（税込） -->
    <template #[`item.mtiBillingAmount`]="{ item }">
      <v-text-field
        v-model.number="item.mtiBillingAmount"
        type="number"
        variant="outlined"
        density="compact"
        hide-details
        class="text-right w-[320px]"
      />
    </template>

    <!-- 入金期日 -->
    <template #[`item.paymentDueDate`]="{ item }">
      {{ formatDate(item.paymentDueDate) }}
    </template>

    <!-- ✅ 入力欄：備考 -->
    <template #[`item.remarks`]="{ item }">
      <v-text-field
        v-model="item.remarks"
        variant="outlined"
        density="compact"
        hide-details
        class="w-[580px]"
        placeholder="備考を入力"
      />
    </template>

    <template #bottom>
      <tr class="total-row border-t border-gray-400 bg-gray-50 font-bold">
        <td colspan="3" class="text-right pr-6 text-base align-middle">合計</td>

        <td class="text-right pr-6 min-w-[320px] text-base align-middle">
          {{ formatAmount(calcSum('mtiBillingAmount')) }}
        </td>

        <!-- 備考列は空 -->
        <td />
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped>
.total-row {
  height: 48px; /* データ行と同じ高さ */
  font-size: 0.95rem;
  background-color: #f9fafb;
  font-weight: 600;
  vertical-align: middle;
}
</style>
