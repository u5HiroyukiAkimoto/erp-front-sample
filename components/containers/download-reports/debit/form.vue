<script setup lang="ts">
import type { DownloadReportDebitData } from '@/stores/download-reports/types'
const { handleApiError } = useApiErrorHandling()

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)

const items: DownloadReportDebitData[] = [
  {
    itemNum: 1,
    isMutualAid: true,
    category: '1',
    payee: '支払先名',
    billingAmount: 2000,
    offsetAmount: 2000,
    mutualAidFee: 2000,
    netAmount: 2000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 2,
    isMutualAid: true,
    category: '1',
    payee: '支払先名',
    billingAmount: 2000,
    offsetAmount: 2000,
    mutualAidFee: 2000,
    netAmount: 2000,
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
    showSuccess('報告書内容を更新しました')
  } catch (err) {
    handleApiError(err, '報告書内容の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <form @submit.prevent="onSubmit">
    <div class="mb-6">
      <UiDownloadReportsDebitTable v-model="items" :loading="apiFetching" />
    </div>
  </form>

  <v-btn
    :disabled="apiFetching"
    color="primaryDark"
    type="submit"
    @click="onSubmit"
  >
    更新
  </v-btn>
</template>
