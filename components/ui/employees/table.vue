<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/employees'
import type { TableDisplayUser } from '@/components/containers/employees/types'

type Props = {
  items: TableDisplayUser[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [id: number | string]
}
const { items, perPage, loading } = defineProps<Props>()
const emit = defineEmits<Emit>()
const headers = [
  {
    title: '社員番号',
    value: 'userNumber',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '所属部署名',
    value: 'departmentName',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '役職',
    value: 'positionName',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '氏名',
    value: 'fullName',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'メールアドレス',
    value: 'email',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '権限グループ',
    value: 'authorityGroup',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'ステータス',
    value: 'status',
    sortable: true,
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
] as const

const onClickSelect = (e: Event, row: { item: TableDisplayUser }) => {
  const id: number | string = row.item.id
  emit('click', id)
}

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}
</script>

<template>
  <div>
    <v-data-table
      :items
      :loading
      :headers
      :items-per-page="perPage"
      multi-sort
      class="max-h-[700px]"
      density="compact"
      hover
      fixed-header
      hide-default-footer
      @click:row="onClickSelect"
    >
      <template #loading>
        <v-skeleton-loader type="table-row@10" />
      </template>
      <template #top="{ page, itemsPerPage }">
        <v-data-table-footer
          :items-per-page-options="PER_PAGE_OPTIONS"
          items-per-page-text="表示件数"
          :page-text="pageText(page, itemsPerPage)"
          :items-per-page="perPage"
          :items-length="items.length"
        />
      </template>

      <template #[`item.departmentName`]="{ item }">
        <div class="d-flex flex-wrap ga-1">
          <v-chip
            v-for="department in item.departmentName"
            :key="department"
            color="primaryDark"
            size="small"
            variant="outlined"
            class="text-capitalize"
          >
            {{ department }}
          </v-chip>
        </div>
      </template>
    </v-data-table>
  </div>
</template>
