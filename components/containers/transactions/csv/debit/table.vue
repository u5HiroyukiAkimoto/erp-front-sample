<script setup lang="ts">
const debitStore = useDebitCsvStore()
const { completeItems } = storeToRefs(debitStore)

const perPage = 50
const loading = ref(false)
const isModalOpen = ref(false)

const selectedDebitId = ref<DebitCsvCompletedData['id'] | null>(null)

const onClickRow = (itemId: DebitCsvCompletedData['id']) => {
  selectedDebitId.value = itemId
  isModalOpen.value = true
}

const selectedDebit = computed(() => {
  return (
    completeItems.value.find((item) => item.id === selectedDebitId.value) ||
    null
  )
})

const { getUploadTargetRecords } = useDebitCsvStore()

// ページ表示時に cookie に残る直近の DEBIT_CSV ジョブを確認し、
// 実行中でなければ結果を取得してテーブルを更新する
onMounted(async () => {
  const latestDebitJobCookie = useCookie<{
    jobId: string
    createdAt: string
  } | null>('erp-debit-csv-latest', { default: () => null })

  const cookie = latestDebitJobCookie.value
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
  <UiTransactionsCsvDebitTable
    :items="completeItems"
    :per-page="perPage"
    :loading="loading"
    @click:row="onClickRow"
  />

  <UiTransactionsCsvDebitModal
    v-model:is-open="isModalOpen"
    :open-data="selectedDebit"
  />
</template>
