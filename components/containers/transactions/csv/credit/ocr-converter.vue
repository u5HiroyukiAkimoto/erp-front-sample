<script setup lang="ts">
import type { ConvertedCreditData, OcrConversionResponse } from '~/types/ocr'
import dayjs from 'dayjs'

const isConverting = ref(false)
const showResultDialog = ref(false)
const conversionResult = ref<OcrConversionResponse | null>(null)

const { parseCsvFile, convertToApiFormat, exportToCsv } =
  useOcrCreditConverter()
const { convertCreditOcr } = useOcrConversionApi()
const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const { handleApiError } = useApiErrorHandling()

const handleConvert = async (file: File) => {
  if (isConverting.value) return

  isConverting.value = true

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
    const response = await convertCreditOcr(convertedData)

    // 4. APIから返却された変換済みデータを保存して表示
    conversionResult.value = response
    showResultDialog.value = true

    if (response.error_count === 0) {
      showSuccess(
        `入金OCRデータの変換が完了しました。(${response.converted_count}件)`
      )
    } else {
      showError(
        `変換が完了しましたが、一部エラーがあります。成功: ${response.converted_count}件 / エラー: ${response.error_count}件`
      )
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

  exportToCsv(conversionResult.value.data as ConvertedCreditData[], filename)

  showSuccess('CSVファイルをダウンロードしました。')
}

const handleCloseDialog = () => {
  showResultDialog.value = false
  conversionResult.value = null
}
</script>

<template>
  <div>
    <UiTransactionsCsvOcrUpload
      type="credit"
      :loading="isConverting"
      @convert="handleConvert"
    />

    <UiTransactionsCsvOcrResultDialog
      v-if="showResultDialog && conversionResult"
      type="credit"
      :data="conversionResult.data"
      :converted-count="conversionResult.converted_count"
      :error-count="conversionResult.error_count"
      @download="handleDownload"
      @close="handleCloseDialog"
    />
  </div>
</template>
