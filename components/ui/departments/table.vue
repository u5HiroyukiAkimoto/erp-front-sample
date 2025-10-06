<script setup lang="ts">
import { DEPARTMENT_TABLE_HEADERS } from '@/constants/departments/table'
import type { DepartmentData } from '@/stores/departments/types'
import { useTableFormatters } from '~/composables/use-common-formatting-data'

type Props = {
  items: DepartmentData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const { formatTextOrDash } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="DEPARTMENT_TABLE_HEADERS"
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

    <template #[`item.locationName`]="{ item }">
      {{ formatTextOrDash(item.locationName) }}
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/departments/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
