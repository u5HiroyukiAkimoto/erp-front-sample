<script setup lang="ts">
import { CREDIT_TABLE_HEADERS } from '@/constants/download-reports/table'
import type { DownloadReportCreditData } from '@/stores/download-reports/types'

type Props = {
  items: DownloadReportCreditData[]
  loading: boolean
}

const props = defineProps<Props>()
const { formatTextOrDash, formatDate } = useTableFormatters()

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

    <!-- ✅ 入力欄：請求金額 -->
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
  </v-data-table>
</template>
