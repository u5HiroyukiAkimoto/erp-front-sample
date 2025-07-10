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

const formatBooleanCircle = (value: boolean | null | undefined): string =>
  value === true ? '〇' : '-'

// const getColumnIcon = (key: string): string | null => {
//   switch (key) {
//     case 'cash':
//       return 'mdi-currency-jpy'
//     case 'order':
//       return 'mdi-order-bool-descending-variant'
//     case 'report':
//       return 'mdi-note-text'
//     case 'progress':
//       return 'mdi-notebook'
//     case 'storage':
//       return 'mdi-layers-triple'
//     case 'stockImport':
//       return 'mdi-database-import'
//     case 'adminManage':
//       return 'mdi-account-circle'
//     case 'masterManage':
//       return 'mdi-database-cog'
//     default:
//       return null
//   }
// }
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
        {{ formatBooleanCircle(item.transaction) }}
      </template>
      <template #[`item.order`]="{ item }">
        {{ formatBooleanCircle(item.order) }}
      </template>
      <template #[`item.orderMerge`]="{ item }">
        {{ formatBooleanCircle(item.orderMerge) }}
      </template>
      <template #[`item.report`]="{ item }">
        {{ formatBooleanCircle(item.report) }}
      </template>
      <template #[`item.progress`]="{ item }">
        {{ formatBooleanCircle(item.progress) }}
      </template>
      <template #[`item.storage`]="{ item }">
        {{ formatBooleanCircle(item.storage) }}
      </template>
      <template #[`item.stockImport`]="{ item }">
        {{ formatBooleanCircle(item.stockImport) }}
      </template>
      <template #[`item.masterManageDepartment`]="{ item }">
        {{ formatBooleanCircle(item.masterManageDepartment) }}
      </template>
      <template #[`item.masterManageAdmin`]="{ item }">
        {{ formatBooleanCircle(item.masterManageAdmin) }}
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
