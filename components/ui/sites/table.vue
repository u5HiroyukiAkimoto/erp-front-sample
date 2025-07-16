<script setup lang="ts">
import { SITE_TABLE_HEADERS } from '@/constants/sites/table'
import type { SitesTableItem } from '@/components/containers/sites/types/table'
type Props = {
  items: SitesTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="SITE_TABLE_HEADERS"
    multi-sort
    density="compact"
    hover
    fixed-header
    hide-default-footer
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/sites/' + item.id"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
