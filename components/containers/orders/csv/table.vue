<script setup lang="ts">
// import type { Item as UiOrdersTableItem } from '@/components/ui/orders/table.vue'

// // サンプルデータ 一覧と同等のものにしています
// const items: UiOrdersTableItem[] = [
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
//   {
//     select: false,
//     orderId: '999999999',
//     siteId: '999999999999999...',
//     projectName: '************',
//     SupplierName: 'クライアントXXX',
//     constructionName: '工事A',
//     credits: '20',
//     debits: '1',
//   },
// ]

const creditStore = useCreditCsvStore()
const { completeItems } = storeToRefs(creditStore)

const perPage = 50
const loading = ref(false)

const onClickRow = (item: UiOrdersTableItem) => {
  console.log(item)
}

const { getUploadTargetRecords } = useCreditCsvStore()

// ページ表示時に cookie に残る直近の CREDIT_CSV ジョブを確認し、
// 実行中でなければ結果を取得してテーブルを更新する
onMounted(async () => {
  const latestCreditJobCookie = useCookie<{
    jobId: string
    createdAt: string
  } | null>('erp-credit-csv-latest', { default: () => null })

  const cookie = latestCreditJobCookie.value
  if (!cookie || !cookie.jobId) return

  try {
    loading.value = true
    await getUploadTargetRecords(cookie.jobId)
    loading.value = false
  } catch (err) {
    console.error('getUploadTargetRecords error', err)
  }
})
</script>

<template>
  <UiOrdersTable
    :items="completeItems"
    :per-page
    :loading
    @click="onClickRow"
  />
</template>
