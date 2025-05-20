<script setup lang="ts">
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
]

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
]
</script>

<template>
  <v-card>
    <v-card-title>取引一覧</v-card-title>
    <v-data-table
      :headers="headers"
      :items="items"
      class="elevation-1"
      :items-per-page="20"
      :footer-props="{ 'items-per-page-options': [20, 50, 100] }"
    >
      <template #[`item.note`]="{ item }">
        <span class="truncate block max-w-xs">{{ item.note }}</span>
      </template>
    </v-data-table>
  </v-card>
</template>
