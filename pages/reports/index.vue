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

const { post, deleteParam } = useAuthenticatedFetch()
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)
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

const selectedList = ref<number[]>([])

const iDExtraction = () => {
  const targetReportList = reports.value.filter((report) =>
    selectedList.value.some((selectedId) => selectedId === report.id)
  )
  return targetReportList.map((report) => report.id)
}

const reportExecution = async () => {
  fetching.value = true
  // idを元に対象データを抽出する
  const targetIdsList = iDExtraction()
  try {
    // 成功時の処理
    await postCompletionReport(targetIdsList)
    console.log('完成報告が完了しました。')
    await fetchReport(router.currentRoute.value.query)
    selectedList.value = []
  } catch (error) {
    console.error('完成報告が失敗しました。:', error)
    showError('完成報告が失敗しました。', 5000)
  } finally {
    fetching.value = false
  }
}

const postCompletionReport = async (param: number[]) => {
  try {
    await post('/v1/finances/complete', {
      finance_ids: param,
    })
  } catch (error) {
    console.error('完成報告の実行に失敗:', error)
    throw error
  }
}

const cancelReport = async () => {
  fetching.value = true
  // idを元に対象データを抽出する
  const targetIdsList = iDExtraction()
  try {
    // 成功時の処理
    await deleteCompletionReport(targetIdsList)
    console.log('完成報告の取り消しが完了しました。')
    await fetchReport(router.currentRoute.value.query)
    selectedList.value = []
  } catch (error) {
    console.error('完成報告の取り消しが失敗しました。:', error)
    showError('完成報告の取り消しが失敗しました。', 5000)
  } finally {
    fetching.value = false
  }
}

const deleteCompletionReport = async (param: number[]) => {
  try {
    await deleteParam('/v1/finances/complete', {
      finance_ids: param,
    })
  } catch (error) {
    console.error('完成報告の取り消しに失敗:', error)
    throw error
  }
}
</script>

<template>
  <div class="mb-4">
    <ContainersReportsSearch v-model="fetching" />
  </div>

  <div class="mb-12">
    <ContainersReportsTable
      v-model:selected-list="selectedList"
      :loading="fetching"
    />
  </div>
  <div class="mb-4 text-right">
    <ContainersReportsCompletionReportButtons
      :selected-list="selectedList"
      :loading="fetching"
      @report-execution="reportExecution"
      @report-cancel="cancelReport"
    />
  </div>
</template>
