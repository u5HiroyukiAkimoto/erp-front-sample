<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { CREDIT_CSV_TABLE_HEADERS } from '~/constants/transactions/csv/credit-table'
import dayjs from 'dayjs'

type Props = {
  items: CreditCsvCompletedData[]
  perPage: number
  loading: boolean
}

type Emit = {
  'click:row': [CreditCsvCompletedData['id']]
}

const { items, perPage, loading } = defineProps<Props>()
const emit = defineEmits<Emit>()

const headers = CREDIT_CSV_TABLE_HEADERS

const { formatTaxRate, formatTaxCategory } = useTableTransactionFormatters()

// 日付を YYYY/MM/DD で表示 (dayjs)
const formatDateYmd = (value: string | null | undefined) => {
  if (!value) return ''
  try {
    return dayjs(value).format('YYYY/MM/DD')
  } catch {
    return ''
  }
}

// 数値を toLocaleString() でカンマ区切り表示
const formatNumber = (value: number | string | null | undefined) => {
  if (value === null || value === undefined || value === '') return ''
  const n = Number(value)
  if (Number.isNaN(n)) return ''
  return n.toLocaleString()
}

const onClickSelect = (e: Event, row: { item: CreditCsvCompletedData }) => {
  emit('click:row', row.item.id)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <v-data-table
    :items
    :item-value="'viewNumber'"
    :loading
    :headers
    :items-per-page="perPage"
    class="max-h-[650px] whitespace-nowrap"
    item-selectable
    @click:row="onClickSelect"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>
    <template #top="{ page, itemsPerPage }">
      <v-data-table-footer
        :items-per-page-options="PER_PAGE_OPTIONS"
        items-per-page-text="表示件数"
        :page-text="pageText(page, itemsPerPage)"
        :items-per-page="itemsPerPage"
        :items-length="items.length"
      />
    </template>
    <template #[`item.taxRate`]="{ item }">
      {{ formatTaxRate(item.taxRate) }}
    </template>

    <template #[`item.taxCategory`]="{ item }">
      {{ formatTaxCategory(item.taxCategory) }}
    </template>

    <!-- 日付表示: YYYY/MM/DD -->
    <template #[`item.invoiceDate`]="{ item }">
      {{ formatDateYmd(item.invoiceDate) }}
    </template>
    <template #[`item.acceptanceDate`]="{ item }">
      {{ formatDateYmd(item.acceptanceDate) }}
    </template>
    <template #[`item.recordingDate`]="{ item }">
      {{ formatDateYmd(item.recordingDate) }}
    </template>
    <template #[`item.creditDate`]="{ item }">
      {{ formatDateYmd(item.creditDate) }}
    </template>

    <!-- 数値表示: カンマ区切り、右揃え -->
    <template #[`item.amountPreTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.amountPreTax)
      }}</span>
    </template>
    <template #[`item.amountWithTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.amountWithTax)
      }}</span>
    </template>
    <template #[`item.interimWipReceivedWithTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.interimWipReceivedWithTax)
      }}</span>
    </template>
    <template #[`item.interimWipReceivedPreTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.interimWipReceivedPreTax)
      }}</span>
    </template>
    <template #[`item.interimCompletedWorkWithTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.interimCompletedWorkWithTax)
      }}</span>
    </template>
    <template #[`item.interimCompletedWorkPreTax`]="{ item }">
      <span class="text-right block">{{
        formatNumber(item.interimCompletedWorkPreTax)
      }}</span>
    </template>
  </v-data-table>
</template>
