<script setup lang="ts">
import { INDUSTRIE_TABLE_HEADERS } from '@/constants/industries/table'
import type { IndustrieData } from '@/stores/industries/types'
type Props = {
  items: IndustrieData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="INDUSTRIE_TABLE_HEADERS"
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

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/industries/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
