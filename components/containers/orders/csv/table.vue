<script setup lang="ts">
const orderStore = useOrderCsvStore()
const { completeItems } = storeToRefs(orderStore)

const perPage = 50
const loading = ref(false)

const { getUploadTargetRecords } = useOrderCsvStore()

// ページ表示時に cookie に残る直近の ORDER_CSV ジョブを確認し、
// 実行中でなければ結果を取得してテーブルを更新する
onMounted(async () => {
  const latestOrderJobCookie = useCookie<{
    jobId: string
    createdAt: string
  } | null>('erp-order-csv-latest', { default: () => null })

  const cookie = latestOrderJobCookie.value
  if (!cookie || !cookie.jobId) return

  try {
    loading.value = true
    await getUploadTargetRecords(cookie.jobId)

    console.log(completeItems.value)

    loading.value = false
  } catch (err) {
    console.error('getUploadTargetRecords error', err)
  }
})
</script>

<template>
  <UiOrdersCsvTable :items="completeItems" :per-page :loading />
</template>
