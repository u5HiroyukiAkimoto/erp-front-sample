<script setup lang="ts">
const creditStore = useCreditCsvStore()
const { completeItems } = storeToRefs(creditStore)

const perPage = 5
const loading = ref(false)
const isModalOpen = ref(false)
const hasActiveCreditJob = ref(false)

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

// ページ表示時に cookie に残る直近の CREDIT_CSV ジョブを確認し、
// 実行中でなければ結果を取得してテーブルを更新する
onMounted(async () => {
  const jobStore = useJobStore()
  const { getJobsFromCookie } = useJobCookies()
  const { getUploadTargetRecords } = useCreditCsvStore()

  // 実行中の同種ジョブがあるか確認
  const activeCreditJobs = jobStore.getActiveJobs.filter(
    (j) => j.type === 'CREDIT_CSV'
  )
  if (activeCreditJobs.length > 0) {
    hasActiveCreditJob.value = true
    return
  }

  const jobsInCookie = getJobsFromCookie()
  const creditJobs = jobsInCookie.filter((j) => j.type === 'CREDIT_CSV')
  if (creditJobs.length === 0) return

  creditJobs.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  const latest = creditJobs[0]

  try {
    await getUploadTargetRecords(latest.jobId)
  } catch (err) {
    console.error('getUploadTargetRecords error', err)
  }
})
</script>

<template>
  <UiTransactionsCsvCreditTable
    :items="completeItems"
    :per-page="perPage"
    :loading="loading"
    @click:row="onClickRow"
  />

  <div v-if="hasActiveCreditJob" class="mt-4">
    <v-alert type="info" variant="tonal">
      現在別の入金CSV取込ジョブが実行中です。完了次第、一覧に表示されます。
    </v-alert>
  </div>

  <UiTransactionsCsvCreditModal
    v-model:is-open="isModalOpen"
    :open-data="selectedCredit"
    :orders="[]"
    :suppliers="[]"
  />
</template>
