<script setup lang="ts">
import type { OcrCreditConversionRecord } from '~/types/ocr'
import dayjs from 'dayjs'

const fileData = ref<File[]>([])
const errorMessage = ref('')
const isConverting = ref(false)
const showResultDialog = ref(false)
type ConversionResultState<T> = {
  data: T[]
  convertedCount: number
  errorCount: number
}

const conversionResult =
  ref<ConversionResultState<OcrCreditConversionRecord> | null>(null)

const { parseCsvFile, convertToApiFormat, exportToCsv } =
  useOcrCreditConverter()
const { convertCreditOcr } = useOcrConversionApi()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()

const handleUpload = async () => {
  if (isConverting.value) return
  if (!fileData.value.length) {
    showError('CSVファイルを選択してください。')
    return
  }

  const file = fileData.value[0]
  isConverting.value = true
  conversionResult.value = null
  showResultDialog.value = false

  try {
    // 1. CSVファイルをパース
    const ocrRows = await parseCsvFile(file)

    if (ocrRows.length === 0) {
      showError('CSVファイルにデータが含まれていません。')
      return
    }

    // 2. API送信用のJSON形式に変換
    const convertedData = convertToApiFormat(ocrRows)

    // 3. APIに送信して変換 (サーバー側で検証・変換処理)
    const requestedCount = convertedData.length
    const response = await convertCreditOcr(convertedData)

    if (Array.isArray(response)) {
      const convertedCount = response.length
      const errorCount = Math.max(requestedCount - convertedCount, 0)

      conversionResult.value = {
        data: response,
        convertedCount,
        errorCount,
      }
      showResultDialog.value = true

      if (errorCount === 0) {
        showSuccess(`入金OCRデータの変換が完了しました。(${convertedCount}件)`)
      } else {
        showError(
          `変換が完了しましたが、一部エラーがあります。成功: ${convertedCount}件 / エラー: ${errorCount}件`
        )
      }

      // ファイルをクリア
      fileData.value = []
    } else {
      const apiErrorMessage = response.code
        ? `${response.message} (コード: ${response.code})`
        : response.message
      showError(apiErrorMessage)
    }
  } catch (err) {
    handleApiError(err, '入金OCRデータの変換中にエラーが発生しました。')
  } finally {
    isConverting.value = false
  }
}

const handleDownload = () => {
  if (!conversionResult.value) return

  const timestamp = dayjs().format('YYYYMMDD_HHmmss')
  const filename = `入金OCR変換結果_${timestamp}.csv`

  exportToCsv(conversionResult.value.data, filename)

  showSuccess('CSVファイルをダウンロードしました。')
}

const handleCloseDialog = () => {
  showResultDialog.value = false
  conversionResult.value = null
}
</script>

<template>
  <UiTransactionsCsvOcrUpload
    v-model:file-data="fileData"
    v-model:error-message="errorMessage"
    type="credit"
    @upload="handleUpload"
  />

  <UiTransactionsCsvOcrDialog
    v-if="showResultDialog && conversionResult"
    type="credit"
    :data="conversionResult.data"
    :converted-count="conversionResult.convertedCount"
    :error-count="conversionResult.errorCount"
    @download="handleDownload"
    @close="handleCloseDialog"
  />
</template>
