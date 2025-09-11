<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/transactions'
import { CREDIT_CSV_TABLE_HEADERS } from '~/constants/transactions/csv/credit-table'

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

const { formatTaxRate } = useTableTransactionFormatters()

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
    class="max-h-[650px]"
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
    <template #[`item.taxRate`]="{ item }"
      >{{ formatTaxRate(item.taxRate) }}
    </template>
  </v-data-table>
</template>
