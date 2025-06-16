<script setup lang="ts">
import type { Item as UiOrdersTableItem } from '@/components/ui/orders/table.vue'

// サンプルデータ 一覧と同等のものにしています
const items: UiOrdersTableItem[] = [
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
  {
    select: false,
    orderId: '999999999',
    siteId: '999999999999999...',
    projectName: '************',
    SupplierName: 'クライアントXXX',
    constructionName: '工事A',
    credits: '20',
    debits: '1',
  },
]

const perPage = 5
const loading = ref(false)

const onClickRow = (item: UiOrdersTableItem) => {
  console.log(item)
}
</script>

<template>
  <UiOrdersTable :items :per-page :loading @click="onClickRow" />
</template>
