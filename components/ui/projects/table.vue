<script setup lang="ts">
import { PROJECT_TABLE_HEADERS } from '@/constants/projects/table'
import type { ProjectsTableItem } from '@/components/containers/projects/types/table'
type Props = {
  items: ProjectsTableItem[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="PROJECT_TABLE_HEADERS"
    multi-sort
    density="compact"
    hover
    fixed-header
    hide-default-footer
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>

    <template #[`item.grossProfitMargin`]="{ item }">
      {{ item.grossProfitMargin }}%
    </template>
    <template #[`item.operatingProfitMargin`]="{ item }">
      {{ item.operatingProfitMargin }}%
    </template>

    <template #[`item.edit`]="{ item }">
      <v-btn
        color="primaryDark"
        variant="outlined"
        density="compact"
        :to="'/masters/projects/' + item.id + '/edit'"
      >
        <span class="text-xs">編集</span>
      </v-btn>
    </template>
  </v-data-table>
</template>
