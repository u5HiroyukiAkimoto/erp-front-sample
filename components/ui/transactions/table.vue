<script setup lang="ts">
export type Item = {
  department: string
  project: string
  siteId: string
  client: string
  construction: string
  amount: string
  scheduledDate: string
  billingType: string
  note: string
}

type Props = {
  items: Item[]
  perPage: number
  loading: boolean
}

type Emit = {
  click: [item: Item]
}

const { items, perPage } = defineProps<Props>()
const emit = defineEmits<Emit>()

// テーブルのカラム定義
const headers = [
  { title: '部門', value: 'department' },
  { title: 'PJ名', value: 'project' },
  { title: 'サイトID', value: 'siteId' },
  { title: '取引先', value: 'client' },
  { title: '工事名', value: 'construction' },
  { title: '金額(税別)', value: 'amount' },
  { title: '入金予定日', value: 'scheduledDate' },
  { title: '請求の種別', value: 'billingType' },
  { title: '備考', value: 'note' },
] as const

const onClickSelect = (item: Item) => {
  emit('click', item)
}
</script>

<template>
  <v-data-table
    :items
    :loading
    :headers
    :items-per-page="perPage"
    multi-sort
    hover
    fixed-header
    item-selectable
    hide-default-footer
    @click:row="onClickSelect"
  >
    <template #top>
      <v-data-table-footer />
    </template>
    <template #[`item.note`]="{ item }">
      <span class="truncate block max-w-xs">{{ item.note }}</span>
    </template>
  </v-data-table>
</template>
