<script setup lang="ts">
const fileData = ref<File[]>([])
const isUploading = ref(false)

const { getUploadUrl } = useInventoryApiStore()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()

// layoutのジョブ管理機能を使用
const { startInventoryJobPolling } = useInventoryCsvPolling()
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

    // ジョブをstoreに追加
    addJob(jobId, `在庫CSV取込: ${file.name}`, 'INVENTORY_CSV', 'PENDING')

    // ポーリング開始
    startInventoryJobPolling(jobId)

    showSuccess(
      'CSVファイルのアップロードを開始しました。処理状況は上部のアラートでご確認ください。'
    )

    // ファイル選択をクリア
    fileData.value = []
  } catch (err) {
    handleApiError(err, 'CSVアップロード中にエラーが発生しました。')
  } finally {
    isUploading.value = false
  }
}
</script>

<template>
  <div class="mb-4">
    <v-alert
      text="当月分の在庫データを取り込むことができます"
      type="warning"
      variant="tonal"
    />
  </div>
  <UiInventoryWithdrawalsCsvUpload
    v-model:file-data="fileData"
    @upload="handleUpload"
  />
</template>
