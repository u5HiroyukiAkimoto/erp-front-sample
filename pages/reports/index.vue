<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)
const { fetchReport } = reportStore

const fetching = ref(false)

onMounted(async () => {
  await fetchReportList()
})

const hasIncompleteReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => !obj.isDone)
)

const hasCompletedReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => obj.isDone)
)

const fetchReportList = async () => {
  fetching.value = true
  try {
    // クエリパラメータがあればそれを渡す
    await fetchReport(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-4">
      <ContainersReportsSearch v-model="fetching" />
    </div>

    <div class="mb-4">
      <ContainersReportsTable :loading="fetching" />
    </div>
    <div class="mb-4 text-right">
      <UiReportsCompletionReportButtons
        :save-disabled="hasCompletedReports"
        :cansel-disabled="hasIncompleteReports"
      />
    </div>
  </div>
</template>
