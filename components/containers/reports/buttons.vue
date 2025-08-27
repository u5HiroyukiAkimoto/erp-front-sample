<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const { handleApiError } = useApiErrorHandling()

const router = useRouter()
const reportStore = useReportStore()
const { reports, selectedRecords } = storeToRefs(reportStore)
const {
  fetchReport,
  resetSelectedRecords,
  postCompletionReport,
  deleteCompletionReport,
} = reportStore

// selection 基準の活性条件
const selectedReports = computed(() =>
  reports.value.filter((r) => selectedRecords.value.includes(r.id))
)
const allSelectedDone = computed(
  () =>
    selectedReports.value.length > 0 &&
    selectedReports.value.every((r) => r.isDone)
)
const allSelectedNotDone = computed(
  () =>
    selectedReports.value.length > 0 &&
    selectedReports.value.every((r) => !r.isDone)
)

const fetching = defineModel<boolean>('loading', { default: false })

const reportExecution = async () => {
  try {
    fetching.value = true
    await postCompletionReport()
    await fetchReport(router.currentRoute.value.query)
    resetSelectedRecords()
    showSuccess('完成報告が成功しました。', 5000)
  } catch (error) {
    handleApiError(error, '完成報告が失敗しました。')
  } finally {
    fetching.value = false
  }
}

const cancelReport = async () => {
  try {
    fetching.value = true
    await deleteCompletionReport()
    await fetchReport(router.currentRoute.value.query)
    resetSelectedRecords()
    showSuccess('完成報告の取り消しが成功しました。', 5000)
  } catch (error) {
    handleApiError(error, '完成報告の取り消しが失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div class="flex justify-end items-center gap-2">
    <v-btn
      color="success"
      :disabled="!allSelectedNotDone || loading"
      @click="reportExecution"
    >
      完成報告する
    </v-btn>
    <v-btn
      color="error"
      :disabled="!allSelectedDone || loading"
      @click="cancelReport"
    >
      完成報告を取り消す
    </v-btn>
  </div>
</template>
