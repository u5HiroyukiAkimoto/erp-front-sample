<script setup lang="ts">
import Papa from 'papaparse'
import { useTransactionsCsvStore } from '@/stores/transactions/csv'

const fileData = ref<File[]>([])
const isUploading = ref(false)
const csvStore = useTransactionsCsvStore()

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

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const parsedItems = (results.data as Record<string, unknown>[]).map(
          (row) => ({
            department: String(row.department ?? ''),
            project: String(row.project ?? ''),
            siteId: String(row.site_id ?? ''),
            client: String(row.supplier_id ?? ''),
            construction: String(row.order_code ?? ''),
            amount: String(row.amount_with_tax ?? ''),
            scheduledDate: String(row.expected_credit_date ?? ''),
            billingType: String(row.invoice_type_id ?? ''),
            note: String(row.remarks ?? ''),
          })
        )
        csvStore.setItems(parsedItems)
      },
    })

    showSuccess('CSVファイルをアップロードしました。表示に反映しました。')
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
