<script setup lang="ts">
import { PROJECT_TABLE_HEADERS } from '@/constants/projects/table'
import type { ProjectData } from '@/stores/projects/types'
type Props = {
  items: ProjectData[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const { formatPercentage, formatBooleanCircle } = useTableFormatters()
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers="PROJECT_TABLE_HEADERS"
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

    <template #[`item.targetGrossProfitRate`]="{ item }">
      <span class="text-right block">{{
        formatPercentage(item.targetGrossProfitRate)
      }}</span>
    </template>
    <template #[`item.targetOrdinaryProfitRate`]="{ item }">
      <span class="text-right block">{{
        formatPercentage(item.targetOrdinaryProfitRate)
      }}</span>
    </template>

    <template #[`item.isSbRelated`]="{ item }">
      {{ formatBooleanCircle(item.isSbRelated) }}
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
