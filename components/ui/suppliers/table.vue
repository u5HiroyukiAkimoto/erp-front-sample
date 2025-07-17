<script setup lang="ts">
import { SUPPLIER_TABLE_HEADERS } from '@/constants/suppliers/table'
import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'
type Props = {
  items: SuppliersTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="SUPPLIER_TABLE_HEADERS"
    multi-sort
    density="compact"
    hover
    fixed-header
    hide-default-footer
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.monthly_debit_day`]="{ item }">
      {{ item.monthly_debit_day }}日
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/suppliers/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
