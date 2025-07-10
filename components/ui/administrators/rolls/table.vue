<script setup lang="ts">
import { ROLE_TABLE_HEADERS } from '@/constants/roles/table'
type Item = {
  id: number
  role: string
  transaction: boolean
  order: boolean
  orderMerge: boolean
  report: boolean
  progress: boolean
  storage: boolean
  stockImport: boolean
  masterManageAdmin: boolean
  masterManageDepartment: boolean
}

type Props = {
  items: Item[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
</script>

<template>
  <div>
    <v-data-table
      :items
      :loading
      :headers="ROLE_TABLE_HEADERS"
      multi-sort
      density="compact"
      hover
      fixed-header
      hide-default-footer
    >
      <template #loading>
        <v-skeleton-loader type="table-row@10" />
      </template>

      <template #[`item.transaction`]="{ item }">
        {{ item.transaction ? '◯' : '-' }}
      </template>
      <template #[`item.order`]="{ item }">
        {{ item.order ? '◯' : '-' }}
      </template>
      <template #[`item.orderMerge`]="{ item }">
        {{ item.orderMerge ? '◯' : '-' }}
      </template>
      <template #[`item.report`]="{ item }">
        {{ item.report ? '◯' : '-' }}
      </template>
      <template #[`item.progress`]="{ item }">
        {{ item.progress ? '◯' : '-' }}
      </template>
      <template #[`item.storage`]="{ item }">
        {{ item.storage ? '◯' : '-' }}
      </template>
      <template #[`item.stockImport`]="{ item }">
        {{ item.stockImport ? '◯' : '-' }}
      </template>
      <template #[`item.masterManageDepartment`]="{ item }">
        {{ item.masterManageDepartment ? '◯' : '-' }}
      </template>
      <template #[`item.masterManageAdmin`]="{ item }">
        {{ item.masterManageAdmin ? '◯' : '-' }}
      </template>

      <template #[`item.edit`]="{ item }">
        <v-btn
          color="primaryDark"
          variant="outlined"
          density="compact"
          :to="'/administrators/rolls/' + item.id"
        >
          <span class="text-xs">編集</span>
        </v-btn>
      </template>
    </v-data-table>
  </div>
</template>
