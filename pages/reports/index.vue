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
const { fetchReport } = reportStore

const fetching = ref(false)

onMounted(async () => {
  await fetchReportList()
})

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
  <div class="mb-4">
    <ContainersReportsSearch v-model="fetching" />
  </div>

  <div class="mb-12">
    <ContainersReportsTable :loading="fetching" />
  </div>
  <div class="mb-4 text-right">
    <ContainersReportsCompletionReportButtons
      :loading="fetching"
      @report-change="fetchReportList"
    />
  </div>
</template>
