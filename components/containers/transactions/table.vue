<script setup lang="ts">
import type { Item as UiTransactionsTableItem } from '@/components/ui/transactions/table.vue'

// サンプルデータ
const items = [
  {
    department: '部門名A一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
  {
    department: '部門名B一部...',
    project: '************',
    siteId: '999999999999999...',
    client: 'ソフトバンク（株）',
    construction: 'ソフトバンク（株）',
    amount: '999,999,999円',
    scheduledDate: 'YYYY/MM/DD',
    billingType: '着手金',
    note: '備考欄の一部が表示されます。',
  },
]

const perPage = 5
const loading = ref(false)

const onClickRow = (item: UiTransactionsTableItem) => {
  console.log(item)
}
</script>

<template>
  <UiTransactionsTable :items :per-page :loading @click="onClickRow" />
</template>
