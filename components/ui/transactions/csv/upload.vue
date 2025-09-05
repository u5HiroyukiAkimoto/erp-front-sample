<script setup lang="ts">
import { useSnackbarStore } from '@/stores/snackbar'
import { useCreditStore } from '@/stores/transactions/credit'
import { useTransactionsCsvStore } from '@/stores/transactions/csv'
import type { TransactionCreditFormData } from '@/components/containers/transactions/types'
import dayjs from 'dayjs'

const fileData = ref<File[]>([])
const errorMessage = ref('')
const tab = ref<string | null>('credits')
const isLoading = ref(false)

const { showError, showSuccess } = useSnackbarStore()
const creditStore = useCreditStore()
const csvStore = useTransactionsCsvStore()

const headerMap: Record<string, keyof TransactionCreditFormData> = {
  order_code: 'orderCode',
  order_number: 'orderNumber',
  branch_code: 'branchCode',
  recording_date: 'recordingDate',
  acceptance_date: 'acceptanceDate',
  remarks: 'remarks',
  supplier_code: 'supplierId',
  category: 'categoryId',
  tax_category: 'taxCategory',
  tax_rate: 'taxRate',
  qualified_business_number: 'qualifiedBusinessNumber',
  amount_pre_tax: 'amountPreTax',
  amount_with_tax: 'amountWithTax',
  interim_wip_received_with_tax: 'interimWipReceivedWithTax',
  interim_wip_received_pre_tax: 'interimWipReceivedPreTax',
  interim_completed_work_with_tax: 'interimCompletedWorkWithTax',
  interim_completed_work_pre_tax: 'interimCompletedWorkPreTax',
  credit_date: 'creditDate',
  expected_credit_date: 'expectedCreditDate',
  cash_amount_pre_tax: 'cashAmountPreTax',
  cash_amount_with_tax: 'cashAmountWithTax',
  bill_site_days: 'siteData',
  bill_ratio: 'billRatio',
  bill_issue_date: 'billIssueDate',
  bill_due_date: 'billDueDate',
  bill_credit_date: 'billCreditConfirmationDate',
  bill_amount_pre_tax: 'billAmountPreTax',
  bill_amount_with_tax: 'billAmountWithTax',
  invoice_type: 'invoiceTypeId',
  invoice_number: 'invoiceNumber',
  invoice_date: 'invoiceDate',
}

const creditMethodMap: Record<string, number[]> = {
  現金: [1],
  手形: [3],
  でんさい: [2],
  現金手形: [1, 3],
  現金でんさい: [1, 2],
}

const taxRateMap: Record<
  string,
  'STANDARD_10' | 'STANDARD_8' | 'REDUCED_8' | 'NON_TAXABLE_0'
> = {
  '10': 'STANDARD_10',
  '8': 'STANDARD_8',
  軽減8: 'REDUCED_8',
  非課税: 'NON_TAXABLE_0',
}

const taxCategoryMap: Record<string, 'TAXABLE_11' | 'NON_TAXABLE_0'> = {
  課税: 'TAXABLE_11',
  非課税: 'NON_TAXABLE_0',
}

const categoryMap: Record<string, number> = {
  未完成工事受入金: 1,
  完成工事高: 2,
  外注: 3,
  材料: 4,
  立替: 5,
}

const invoiceTypeMap: Record<string, number> = {
  着手金: 1,
  中間金: 2,
  完了: 3,
}

const handleUpload = async () => {
  if (!fileData.value.length) {
    showError('アップロードするCSVファイルを選択してください。')
    return
  }

  isLoading.value = true
  try {
    const file = fileData.value[0]
    const text = await file.text()

    const lines = text.replace(/\r\n/g, '\n').split('\n').filter(Boolean)
    const [headerLine, ...rows] = lines
    const delimiter = headerLine.includes('\t') ? '\t' : ','
    const headers = headerLine.split(delimiter).map((h) => h.trim())

    console.log('解析したヘッダ:', headers)

    const parsedRows: Partial<TransactionCreditFormData>[] = []

    for (const line of rows) {
      const values = line.split(delimiter)
      const row: Partial<TransactionCreditFormData> = {}

      headers.forEach((h, i) => {
        const rawVal = values[i]?.trim()
        const key = headerMap[h]
        if (!key) return

        if (h === 'credit_method') {
          row.paymentMethod = creditMethodMap[rawVal ?? ''] ?? []
        } else if (key === 'categoryId') {
          row[key] = rawVal ? categoryMap[rawVal] ?? null : null
        } else if (key === 'invoiceTypeId') {
          row[key] = rawVal ? invoiceTypeMap[rawVal] ?? null : null
        } else if (key === 'taxCategory') {
          row[key] = rawVal ? taxCategoryMap[rawVal] ?? null : null
        } else if (key === 'taxRate') {
          row[key] = rawVal ? taxRateMap[rawVal] ?? null : null
        } else if (
          [
            'amountPreTax',
            'amountWithTax',
            'cashAmountPreTax',
            'cashAmountWithTax',
            'billAmountPreTax',
            'billAmountWithTax',
            'siteData',
            'billRatio',
            'invoiceNumber',
          ].includes(key)
        ) {
          row[key] = rawVal ? Number(rawVal) : null
        } else if (
          [
            'interimWipReceivedWithTax',
            'interimWipReceivedPreTax',
            'interimCompletedWorkWithTax',
            'interimCompletedWorkPreTax',
          ].includes(key)
        ) {
          row[key] = rawVal ? Number(rawVal) : null
        } else if (
          [
            'creditDate',
            'recordingDate',
            'acceptanceDate',
            'expectedCreditDate',
            'billIssueDate',
            'billDueDate',
            'billCreditConfirmationDate',
            'invoiceDate',
          ].includes(key)
        ) {
          row[key] = rawVal ? dayjs(rawVal).format('YYYY-MM-DD') : null
        } else {
          row[key] = rawVal || null
        }
      })
      parsedRows.push(row)
    }

    console.log('CSVパース結果（全行）:', parsedRows)

    // 1件ずつ API 登録
    for (const row of parsedRows) {
      try {
        await creditStore.postCreditDataWithRow(row)
      } catch (e) {
        console.error('登録失敗:', row, e)
      }
    }

    const mapped: TransactionCsvItem[] = parsedRows.map((row) => ({
      department: row.orderCode || '-', // CSVには部門名がないので適当
      project: row.categoryId ? row.categoryId.toString() : '-', // number → string
      siteId: row.supplierId ? row.supplierId.toString() : '', // number → string
      client: row.branchCode?.toString() || '',
      construction: row.orderNumber || '',
      amount: row.amountWithTax
        ? `${Number(row.amountWithTax).toLocaleString()}円`
        : '-',
      scheduledDate: row.expectedCreditDate || '',
      billingType:
        row.invoiceTypeId === 1
          ? '着手金'
          : row.invoiceTypeId === 2
          ? '中間金'
          : row.invoiceTypeId === 3
          ? '完了'
          : '',
      note: row.remarks || '',
    }))
    csvStore.setItems(mapped)

    showSuccess('CSVから入金情報を登録しました')
  } catch (e) {
    console.error(e)
    showError('アップロード処理に失敗しました')
  } finally {
    isLoading.value = false
    fileData.value = []
  }
}
</script>

<template>
  <v-tabs v-model="tab" bg-color="gray-light" grow selected-class="isSelected">
    <v-tab value="credits">入金情報登録</v-tab>
    <v-tab value="debits">支払情報登録</v-tab>
  </v-tabs>

  <div class="border-2 border-primary-dark rounded-b-md">
    <v-tabs-window v-model="tab">
      <v-tabs-window-item value="credits">
        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          :loading="isLoading"
          @upload="handleUpload"
        />
      </v-tabs-window-item>
      <v-tabs-window-item value="debits">
        <UiFormCsvUpload
          v-model:file-data="fileData"
          v-model:error-message="errorMessage"
          is-simple
          :loading="isLoading"
          @upload="handleUpload"
        />
      </v-tabs-window-item>
    </v-tabs-window>
  </div>
</template>

<style scoped>
:deep(.isSelected) {
  @apply bg-primary-dark text-white;
}

:deep(.v-ripple__container) {
  @apply bg-white opacity-10;
}

:deep(.v-tab__slider) {
  @apply hidden;
}
</style>
