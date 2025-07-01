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

// 選択可能なアイテム（相殺レコード以外）を取得
const selectableItems = computed(() => {
  return items.filter((item) => !item.isOffsetRecord)
})

// 全選択状態かどうかを判定
const isAllSelected = computed(() => {
  if (!selected.value || selectableItems.value.length === 0) return false
  return selectableItems.value.every((item) =>
    selected.value!.includes(item.id)
  )
})

// 一部選択状態かどうかを判定
const isIndeterminate = computed(() => {
  if (!selected.value || selectableItems.value.length === 0) return false
  const selectedCount = selectableItems.value.filter((item) =>
    selected.value!.includes(item.id)
  ).length
  return selectedCount > 0 && selectedCount < selectableItems.value.length
})

// 全選択/全解除をトグル
const toggleSelectAll = () => {
  if (!selected.value) {
    selected.value = []
  }

  if (isAllSelected.value) {
    // 全解除：選択可能なアイテムを全て選択状態から除外
    selected.value = selected.value.filter(
      (id) => !selectableItems.value.some((item) => item.id === id)
    )
  } else {
    // 全選択：選択可能なアイテムを全て追加（重複は避ける）
    const newSelections = selectableItems.value
      .map((item) => item.id)
      .filter((id) => !selected.value!.includes(id))
    selected.value = [...selected.value, ...newSelections]
  }
}

const isDisplayCheckbox = (item: TableItem) => {
  if (item.isOffsetRecord) return false // 相殺レコードはチェックボックスを表示しない
  if (item.type === '出金' && item.invoiceAmountPreTax > 0) return true // 出金レコードでinvoiceAmountPreTaxが正の値の場合はチェックボックスを表示
}

// 選択状態をトグルする関数
const toggleItemSelection = (item: TableItem) => {
  if (!isDisplayCheckbox(item)) return // 相殺レコードは選択不可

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

/**
 * 表示順序を以下にする
 * 入金・出金
 *  ┗ 正 or 負
 *    ┗ 作成日
 * の順でソートするためのカスタムソート関数
 */
const customSort = computed(() => {
  return [...items].sort((a, b) => {
    // 1. 入金・出金での比較（入金が先、出金が後）
    if (a.type !== b.type) {
      return a.type === '入金' ? -1 : 1
    }

    // 2. 正 or 負での比較（正の値が先、負の値が後）
    const aIsPositive = a.invoiceAmountPreTax >= 0
    const bIsPositive = b.invoiceAmountPreTax >= 0
    if (aIsPositive !== bIsPositive) {
      return aIsPositive ? -1 : 1
    }

    // 3. 作成日での比較（新しい順）
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
})
</script>

<template>
  <v-data-table
    v-model="selected"
    :items="customSort"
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
        v-if="isDisplayCheckbox(item)"
        :model-value="isItemSelected(item)"
        @update:model-value="toggleItemSelection(item)"
      />
    </template>

    <template #[`header.data-table-select`]>
      <v-checkbox-btn
        :model-value="isAllSelected"
        :indeterminate="isIndeterminate"
        @update:model-value="toggleSelectAll"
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
      <div
        class="w-full text-right"
        :class="{ 'text-red-400': item.invoiceAmountPreTax < 0 }"
      >
        {{ item.invoiceAmountPreTax.toLocaleString() }} 円
      </div>
    </template>
  </v-data-table>
</template>

<style scoped>
:deep(.v-data-table__th) {
  @apply !bg-primary-light;
}
</style>
