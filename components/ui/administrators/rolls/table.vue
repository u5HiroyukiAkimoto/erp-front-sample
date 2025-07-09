<script setup lang="ts">
type Item = {
  id: number
  role: string
  cash: boolean
  order: boolean
  report: boolean
  progress: boolean
  storage: boolean
  stockImport: boolean
  adminManage: boolean
  masterManage: boolean
}

type Props = {
  items: Item[]
  loading: boolean
}

const { items, loading } = defineProps<Props>()
const headers = [
  {
    title: '権限グループ',
    value: 'role',
    sortable: false,
    align: 'end',
    cellProps: { class: '!bg-primary-light text-nowrap text-right' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '入出金管理',
    value: 'cash',
    sortable: false,
    color: 'primary',
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: 'オーダー管理',
    value: 'order',
    sortable: false,
    color: 'primary',
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '報告書管理',
    value: 'report',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '工事台帳管理',
    value: 'progress',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '電帳法ストレージ',
    value: 'storage',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '在庫データ取り込み',
    value: 'stockImport',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '管理者管理',
    value: 'adminManage',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: 'マスター管理',
    value: 'masterManage',
    sortable: false,
    align: 'center',
    headerProps: { class: 'text-nowrap' },
    cellProps: { class: 'text-center' },
  },
  {
    title: '',
    value: 'edit',
    sortable: false,
    headerProps: { class: 'text-center' },
    cellProps: { class: 'text-center' },
  },
] as const

const formatBooleanCircle = (value: boolean | null | undefined): string =>
  value === true ? '〇' : '-'

const getColumnIcon = (key: string): string | null => {
  switch (key) {
    case 'cash':
      return 'mdi-currency-jpy'
    case 'order':
      return 'mdi-order-bool-descending-variant'
    case 'report':
      return 'mdi-note-text'
    case 'progress':
      return 'mdi-notebook'
    case 'storage':
      return 'mdi-layers-triple'
    case 'stockImport':
      return 'mdi-database-import'
    case 'adminManage':
      return 'mdi-account-circle'
    case 'masterManage':
      return 'mdi-database-cog'
    default:
      return null
  }
}
</script>

<template>
  <div>
    <v-data-table
      :items
      :loading
      :headers
      multi-sort
      density="compact"
      hover
      fixed-header
      hide-default-footer
    >
      <template #loading>
        <v-skeleton-loader type="table-row@10" />
      </template>

      <template #headers>
        <tr>
          <th
            v-for="header in headers"
            :key="header.value"
            :class="header.headerProps?.class"
          >
            <div class="flex items-center gap-1 justify-center">
              <v-icon
                v-if="getColumnIcon(header.value)"
                size="14"
                color="primaryDark mr-1"
              >
                {{ getColumnIcon(header.value) }}
              </v-icon>
              <span>{{ header.title }}</span>
            </div>
          </th>
        </tr>
      </template>

      <template #[`item.cash`]="{ item }">
        {{ formatBooleanCircle(item.cash) }}
      </template>
      <template #[`item.order`]="{ item }">
        {{ formatBooleanCircle(item.order) }}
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
      <template #[`item.adminManage`]="{ item }">
        {{ formatBooleanCircle(item.adminManage) }}
      </template>
      <template #[`item.masterManage`]="{ item }">
        {{ formatBooleanCircle(item.masterManage) }}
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
