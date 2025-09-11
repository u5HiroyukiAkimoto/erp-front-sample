<script setup lang="ts">
const fileData = ref<File[]>([])
const isUploading = ref(false)

const { getUploadUrl } = useCreditCsvApiStore()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()
const { startCreditJobPolling } = useCreditCsvPolling()
const jobStore = useJobStore()
const { addJob } = jobStore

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
