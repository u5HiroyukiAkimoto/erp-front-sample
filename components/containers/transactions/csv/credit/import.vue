<script setup lang="ts">
import dayjs from 'dayjs'

const fileData = ref<File[]>([])
const isUploading = ref(false)

const { getUploadUrl } = useCreditCsvStore()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()
const { startCreditJobPolling } = useCreditCsvPolling()
const jobStore = useJobStore()
const { addJob } = jobStore

// CSVページ遷移時に最新の入金CSVジョブを復元できるよう、
// jobId を専用の Cookie に保存する（job ストアの Cookie とは別管理）
const WEEK_IN_SECONDS = 60 * 60 * 24 * 7
const latestCreditJobCookie = useCookie<{
  jobId: string
  createdAt: string
} | null>('erp-credit-csv-latest', { maxAge: WEEK_IN_SECONDS })

const handleUpload = async () => {
  if (isUploading.value) return
  if (!fileData.value.length) {
    showError('アップロードするCSVファイルを選択してください。')
    return
  }

  isUploading.value = true
  const file = fileData.value[0]

  try {
    const { url, jobId } = await getUploadUrl(file.name)

    await fetch(url, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': 'text/csv' },
    })

    addJob(jobId, `入金CSV取込: ${file.name}`, 'CREDIT_CSV')
    startCreditJobPolling(jobId)

    // 最新jobIdをCookieに保存（ページ遷移後の復元用）
    latestCreditJobCookie.value = {
      jobId,
      createdAt: dayjs().toISOString(),
    }

    showSuccess(
      'CSVファイルのアップロードを開始しました。処理状況は上部のアラートでご確認ください。'
    )
    fileData.value = []
  } catch (err) {
    handleApiError(err, 'CSVアップロード中にエラーが発生しました。')
    fileData.value = []
  } finally {
    isUploading.value = false
  }
}
</script>

<template>
  <UiTransactionsCsvUpload
    v-model:file-data="fileData"
    @upload="handleUpload"
  />
</template>
