<script setup lang="ts">
const fileData = ref<File[]>([])
const isUploading = ref(false)

const inventoryApiStore = useInventoryApiStore()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()

const handleUpload = async () => {
  if (isUploading.value) return
  if (!fileData.value.length) {
    showError('アップロードするCSVファイルを選択してください。')
    return
  }

  isUploading.value = true
  const file = fileData.value[0]

  try {
    const { url, job_id } = await inventoryApiStore.getUploadUrl(file.name)

    await fetch(url, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': 'text/csv' },
    })

    const result = await inventoryApiStore.getUploadResult(job_id)
    if (result.status === 'COMPLETED') {
      showSuccess('CSVファイルのアップロードが完了しました。')
    } else if (result.status === 'FAILED') {
      showError(
        `アップロードに失敗しました: ${result.error_detail ?? '詳細不明'}`
      )
    } else {
      showError('アップロードが完了していません。処理状況を確認してください。')
    }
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
