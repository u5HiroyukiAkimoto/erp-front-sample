<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const router = useRouter()
const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)
const {
  fetchReport,
  changeSelectList,
  postCompletionReport,
  deleteCompletionReport,
} = reportStore

const hasCompletedReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => obj.isDone)
)

const hasIncompleteReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => !obj.isDone)
)

const fetching = defineModel<boolean>('loading', { default: false })

const reportExecution = async () => {
  // idを元に対象データを抽出する
  try {
    // 成功時の処理
    await postCompletionReport()
    console.log('完成報告が完了しました。')
    fetching.value = true
    await fetchReport(router.currentRoute.value.query)
    changeSelectList([])
  } catch (error) {
    console.error('完成報告が失敗しました。:', error)
    showError('完成報告が失敗しました。', 5000)
  } finally {
    fetching.value = false
  }
}

const cancelReport = async () => {
  // idを元に対象データを抽出する
  try {
    // 成功時の処理
    await deleteCompletionReport()
    console.log('完成報告の取り消しが完了しました。')
    fetching.value = true
    await fetchReport(router.currentRoute.value.query)
    changeSelectList([])
  } catch (error) {
    console.error('完成報告の取り消しが失敗しました。:', error)
    showError('完成報告の取り消しが失敗しました。', 5000)
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="success"
      :disabled="hasCompletedReports || loading"
      @click="reportExecution"
    >
      完成報告する
    </v-btn>
    <v-btn
      color="error"
      :disabled="hasIncompleteReports || loading"
      @click="cancelReport"
    >
      完成報告を取り消す
    </v-btn>
  </div>
</template>
