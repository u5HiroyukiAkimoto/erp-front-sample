<script setup lang="ts">
import dayjs from 'dayjs'
import type { DownloadReportCreditData } from '@/stores/download-reports/types'
const { handleApiError } = useApiErrorHandling()

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)

// --- ダミーデータ ---
const items: DownloadReportCreditData[] = [
  {
    itemNum: 1,
    companyName: 'クロノス株式会社',
    mtiBillingAmount: 10000000000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 2,
    companyName: '株式会社システム',
    mtiBillingAmount: 200000,
    paymentDueDate: '2025/10/31',
    remarks: 'テストテスト',
  },
  {
    itemNum: 3,
    companyName: '株式会社マテリアル',
    mtiBillingAmount: 300000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 4,
    companyName: '株式会社エムティーアイ',
    mtiBillingAmount: 500000,
    paymentDueDate: '2025/10/31',
    remarks: '特記事項なし',
  },
]

// --- 状態管理 ---
const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

// --- CSV出力処理 ---
const downloadCsv = () => {
  const headers = ['項番', '入金先名', '請求金額', '入金期日', '備考']

  const rows = items.map((item) => [
    item.itemNum,
    item.companyName,
    item.mtiBillingAmount.toLocaleString(), // 3桁区切り
    item.paymentDueDate,
    item.remarks,
  ])

  const csvContent =
    '\uFEFF' + [headers, ...rows].map((e) => e.join(',')).join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `入金報告書_${dayjs().format('YYYYMMDD_HHmm')}.csv`
  link.click()
  URL.revokeObjectURL(url)
  showSuccess('CSVを出力しました')
}

// --- 印刷（PDF出力）処理 ---
const printReport = () => {
  window.print()
}

// --- 登録ボタン処理 ---
const onSubmit = async () => {
  try {
    isSubmitting.value = true
    showSuccess('報告書内容を登録しました')
  } catch (err) {
    handleApiError(err, '報告書内容の登録に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <form @submit.prevent="onSubmit">
    <div class="mb-6">
      <UiDownloadReportsCreditTable :items="items" :loading="apiFetching" />
    </div>
  </form>

  <div class="flex justify-end gap-8 mt-8 no-print">
    <v-btn color="success" width="140" @click="onSubmit">更新</v-btn>
    <v-btn color="primaryDark" width="180" @click="downloadCsv">
      <v-icon start>mdi-download</v-icon>CSVで出力する
    </v-btn>
    <v-btn color="primaryDark" width="200" @click="printReport">
      <v-icon start>mdi-printer</v-icon>印刷/PDFで出力する
    </v-btn>
  </div>
</template>

<style scoped>
@media print {
  body {
    background: white;
  }
  .no-print {
    display: none !important;
  }
}
</style>
