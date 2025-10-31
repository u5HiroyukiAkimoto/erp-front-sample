<script setup lang="ts">
import type { DownloadReportCreditData } from '@/stores/download-reports/types'
const { handleApiError } = useApiErrorHandling()

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)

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
    companyName: 'クロノス株式会社',
    mtiBillingAmount: 10000000000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 3,
    companyName: 'クロノス株式会社',
    mtiBillingAmount: 10000000000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 4,
    companyName: 'クロノス株式会社',
    mtiBillingAmount: 10000000000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
]

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  // validation

  try {
    isSubmitting.value = true

    // await updateForecastsAdjustment(costs.value.id)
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
  <div class="flex justify-end gap-8 mt-8">
    <v-btn color="success" width="140">更新</v-btn>
    <v-btn color="primaryDark" width="180" @click="onSubmit">
      <v-icon start>mdi-download</v-icon>CSVで出力する
    </v-btn>
    <v-btn color="primaryDark" width="200">
      <v-icon start>mdi-printer</v-icon>印刷/PDFで出力する
    </v-btn>
  </div>
</template>
