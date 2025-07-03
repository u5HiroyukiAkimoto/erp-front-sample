<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '~/constants/users'
import type { TableDisplayUser } from '@/components/containers/users/types'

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
    title: 'ユーザーID',
    value: 'number',
    sortable: true,
    cellProps: { class: 'text-nowrap' },
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: '部署名',
    value: 'departmentId',
    sortable: true,
    color: 'primary',
    headerProps: { class: '!bg-primary-light text-nowrap' },
  },
  {
    title: 'ユーザー名',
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
      class="max-h-[600px]"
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
    </v-data-table>
  </div>
</template>
