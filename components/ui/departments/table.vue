<script setup lang="ts">
import { DEPARTMENT_TABLE_HEADERS } from '@/constants/departments/table'
import type { DepartmentsTableItem } from '@/components/containers/departments/types/table'
type Props = {
  items: DepartmentsTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="DEPARTMENT_TABLE_HEADERS"
    multi-sort
    density="compact"
    hover
    fixed-header
    hide-default-footer
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.creditDebit`]="{ item }">
      {{ item.code ? '◯' : '-' }}
    </template>
    <template #[`item.report`]="{ item }">
      {{ item.name ? '◯' : '-' }}
    </template>
    <template #[`item.inventory`]="{ item }">
      {{ item.abbreviation ? '◯' : '-' }}
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/departments/' + item.id"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
