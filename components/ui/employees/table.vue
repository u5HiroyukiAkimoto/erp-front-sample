<script setup lang="ts">
import {
  PER_PAGE_OPTIONS,
  EMPLOYEE_TABLE_HEADERS,
} from '~/constants/employees/table'
import type { TableDisplayEmployee } from '@/components/containers/employees/types'

type Props = {
  items: TableDisplayEmployee[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [id: number | string]
}
const { items, perPage, loading } = defineProps<Props>()
const emit = defineEmits<Emit>()

const onClickSelect = (e: Event, row: { item: TableDisplayEmployee }) => {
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
      :headers="EMPLOYEE_TABLE_HEADERS"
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

      <template #[`item.status`]="{ item }">
        <v-chip
          :color="item.status === '可' ? 'success' : 'error'"
          class="text-capitalize w-14"
          size="small"
          variant="outlined"
          label
          :prepend-icon="item.status === '可' ? 'mdi-check' : 'mdi-close'"
          >
          {{ item.status }}
        </v-chip>
      </template>
    </v-data-table>
  </div>
</template>
