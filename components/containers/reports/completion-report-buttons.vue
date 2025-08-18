<script setup lang="ts">
withDefaults(
  defineProps<{
    loading: boolean
  }>(),
  {
    loading: false,
  }
)

const { post, deleteParam } = useAuthenticatedFetch()
const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const reportStore = useReportStore()
const { reports, selected } = storeToRefs(reportStore)
const { changeSelectList } = reportStore

const hasCompletedReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => obj.isDone)
)

const hasIncompleteReports = computed(
  () => reports.value.length === 0 || reports.value.some((obj) => !obj.isDone)
)

type Emit = {
  'report-change': []
}
const emit = defineEmits<Emit>()

const iDExtraction = () => {
  const targetReportList = reports.value.filter((report) =>
    selected.value.some((selectedId) => selectedId === report.id)
  )
  return targetReportList.map((report) => report.id)
}

const reportExecution = async () => {
  // idを元に対象データを抽出する
  const targetIdsList = iDExtraction()
  try {
    // 成功時の処理
    await postCompletionReport(targetIdsList)
    console.log('完成報告が完了しました。')
    emit('report-change')
    changeSelectList([])
  } catch (error) {
    console.error('完成報告が失敗しました。:', error)
    showError('完成報告が失敗しました。', 5000)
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
  // idを元に対象データを抽出する
  const targetIdsList = iDExtraction()
  try {
    // 成功時の処理
    await deleteCompletionReport(targetIdsList)
    console.log('完成報告の取り消しが完了しました。')
    emit('report-change')
    changeSelectList([])
  } catch (error) {
    console.error('完成報告の取り消しが失敗しました。:', error)
    showError('完成報告の取り消しが失敗しました。', 5000)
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
