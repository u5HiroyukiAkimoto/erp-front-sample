<script setup lang="ts">
const creditStore = useCreditCsvStore()
const { completeItems } = storeToRefs(creditStore)

const perPage = 50
const loading = ref(false)
const isModalOpen = ref(false)

const selectedCreditId = ref<CreditCsvCompletedData['id'] | null>(null)

const onClickRow = (itemId: CreditCsvCompletedData['id']) => {
  selectedCreditId.value = itemId
  isModalOpen.value = true
}

const selectedCredit = computed(() => {
  return (
    completeItems.value.find((item) => item.id === selectedCreditId.value) ||
    null
  )
})

const jobStore = useJobStore()
const { getActiveJobs } = storeToRefs(jobStore)
const { getUploadTargetRecords } = useCreditCsvStore()

const hasActiveCreditJob = computed(() =>
  getActiveJobs.value.some((j) => j.type === 'CREDIT_CSV')
)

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
  <div v-if="hasActiveCreditJob" class="mt-4">
    <v-alert type="info" variant="tonal">
      現在別の入金CSV取込ジョブが実行中です。完了次第、一覧に表示されます。
    </v-alert>
  </div>

  <UiTransactionsCsvCreditTable
    :items="completeItems"
    :per-page="perPage"
    :loading="loading"
    @click:row="onClickRow"
  />

  <UiTransactionsCsvCreditModal
    v-model:is-open="isModalOpen"
    :open-data="selectedCredit"
  />
</template>
