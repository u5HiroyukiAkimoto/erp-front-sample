<script setup lang="ts">
import { PER_PAGE_OPTIONS } from '@/constants/orders'
import { TABLE_HEADERS } from '@/constants/orders/merge'
import type { TableItem } from '@/components/containers/orders/merge/transactions/types'

type Props = {
  items: TableItem[]
  perPage: number
  loading: boolean
  showSelect?: boolean
}

const { items, perPage, loading } = defineProps<Props>()

const pageText = (page: number, itemsPerPage: number) => {
  return `全${items.length}件中 ${
    items.length === 0 ? 0 : (page - 1) * itemsPerPage + 1
  }件〜${Math.min(page * itemsPerPage, items.length)}件表示`
}

const selected = defineModel<TableItem['id'][]>()

// 選択状態をトグルする関数
const toggleItemSelection = (item: TableItem) => {
  if (item.isOffsetRecord) return // 相殺レコードは選択不可

  if (!selected.value) {
    selected.value = []
  }

  const index = selected.value.indexOf(item.id)
  if (index > -1) {
    selected.value.splice(index, 1)
  } else {
    selected.value.push(item.id)
  }
}

// アイテムが選択されているかチェック
const isItemSelected = (item: TableItem) => {
  return selected.value?.includes(item.id) || false
}
</script>

<template>
  <v-data-table
    v-model="selected"
    :items
    :loading
    :headers="TABLE_HEADERS"
    :items-per-page="perPage"
    :show-select
    multi-sort
    fixed-header
    hide-default-footer
    no-data-text="データがありません"
    :item-value="(item) => item.id"
  >
    <template #loading>
      <v-skeleton-loader type="table-row@10" />
    </template>
    <template #top="{ page, itemsPerPage }">
      <v-data-table-footer
        :items-per-page-options="PER_PAGE_OPTIONS"
        items-per-page-text="表示件数"
        :page-text="pageText(page, itemsPerPage)"
        :items-per-page="itemsPerPage"
        :items-length="items.length"
      />
    </template>

    <template #[`item.data-table-select`]="{ item }">
      <v-checkbox-btn
        v-if="!item.isOffsetRecord"
        :model-value="isItemSelected(item)"
        @update:model-value="toggleItemSelection(item)"
      />
    </template>

    <template #[`item.type`]="{ item }">
      <v-chip
        :color="item.type === '入金' ? 'success' : 'error'"
        class="text-capitalize"
      >
        {{ item.type }}
      </v-chip>
    </template>

    <template #[`item.invoiceAmountPreTax`]="{ item }">
      <div class="w-full text-right">
        {{ item.invoiceAmountPreTax.toLocaleString() }} 円
      </div>
    </template>

    <template #item="{ item, props }">
      <tr v-bind="props">
        <td>
          <v-checkbox-btn
            v-if="!item.isOffsetRecord"
            :model-value="isItemSelected(item)"
            @update:model-value="toggleItemSelection(item)"
          />
        </td>
        <td>
          <v-chip
            :color="item.type === '入金' ? 'success' : 'error'"
            class="text-capitalize"
          >
            {{ item.type }}
          </v-chip>
        </td>
        <td>{{ item.department }}</td>
        <td>{{ item.project }}</td>
        <td>{{ item.code }}</td>
        <td>{{ item.constructionName }}</td>
        <td>{{ item.supplierName }}</td>
        <td class="text-right">
          {{ item.invoiceAmountPreTax.toLocaleString() }} 円
        </td>
        <td>{{ item.recordingDate }}</td>
      </tr>
    </template>
  </v-data-table>
</template>

<style scoped>
:deep(.v-data-table__th) {
  background-color: rgb(var(--v-theme-primary-light)) !important;
}
</style>
