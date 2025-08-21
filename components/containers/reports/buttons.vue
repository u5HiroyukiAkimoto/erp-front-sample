<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const router = useRouter()
const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)
const {
  fetchReport,
  resetSelectedList,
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
  try {
    fetching.value = true
    await postCompletionReport()
    await fetchReport(router.currentRoute.value.query)
    resetSelectedList()
    showSuccess('完成報告が成功しました。', 5000)
  } catch (error) {
    console.error('完成報告が失敗しました。:', error)
    showError('完成報告が失敗しました。', 5000)
  } finally {
    fetching.value = false
  }
}

const cancelReport = async () => {
  try {
    fetching.value = true
    await deleteCompletionReport()
    await fetchReport(router.currentRoute.value.query)
    resetSelectedList()
    showSuccess('完成報告の取り消しが成功しました。', 5000)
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
