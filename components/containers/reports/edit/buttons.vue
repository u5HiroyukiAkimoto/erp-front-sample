<script setup lang="ts">
const reportEditStore = useReportEditStore()
const {
  pendingRecords,
  hasCompletedPendingRecords,
  hasIncompletePendingRecords,
} = storeToRefs(reportEditStore)
const { completeConstruction, cancelCompletion, fetchConstructionFinancial } =
  reportEditStore

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const route = useRoute()
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

// 当月判定
const { isCurrentMonth } = useCurrentMonthValidation()
const isCurrentMonthData = computed(() => isCurrentMonth(year, month))

// ローディング状態
const isSubmitting = ref(false)
const isCanceling = ref(false)

const reset = async () => {
  if (!hasCompletedPendingRecords.value) return

  try {
    isCanceling.value = true

    // 完了済みのpendingレコードに対して完成取り消しを実行
    const completedRecord = pendingRecords.value.find((record) => record.isDone)
    if (completedRecord) {
      await cancelCompletion(completedRecord.id)
    }

    // データを再取得して状態を更新
    await fetchConstructionFinancial({ orderId, year, month })

    showSuccess('完成報告を取り消しました')
  } catch (error) {
    console.error('完成報告の取り消しに失敗しました:', error)
    showError('完成報告の取り消しに失敗しました')
  } finally {
    isCanceling.value = false
  }
}

const submit = async () => {
  if (!hasIncompletePendingRecords.value) return

  try {
    isSubmitting.value = true

    // 未完了のpendingレコードに対して完成報告を実行
    const incompleteRecord = pendingRecords.value.find(
      (record) => !record.isDone
    )
    if (incompleteRecord) {
      await completeConstruction(incompleteRecord.id)
    }

    // データを再取得して状態を更新
    await fetchConstructionFinancial({ orderId, year, month })

    showSuccess('完成報告をしました')
  } catch (error) {
    console.error('完成報告に失敗しました:', error)
    showError('完成報告に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div v-if="isCurrentMonthData" class="flex justify-end items-center gap-2">
    <v-btn
      color="error"
      :disabled="!hasCompletedPendingRecords || isCanceling"
      :loading="isCanceling"
      @click="reset"
    >
      完成報告を取り消す
    </v-btn>

    <v-btn
      color="success"
      :disabled="!hasIncompletePendingRecords || isSubmitting"
      :loading="isSubmitting"
      @click="submit"
    >
      完成報告をする
    </v-btn>
  </div>
</template>
