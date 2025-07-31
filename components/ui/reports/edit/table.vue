<script setup lang="ts">
import { REPORTS_EDIT_TABLE_HEADERS } from '@/constants/reports/edit/table'
import type { ReportsEditData } from '@/stores/reports/edit/types'
type Props = {
  items: ReportsEditData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table :items :loading :headers="REPORTS_EDIT_TABLE_HEADERS">
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>
  </v-data-table>
</template>
