<script setup lang="ts">
import dayjs from 'dayjs'
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

type Props = {
  records: ConstructionFinancialData[]
}

const props = defineProps<Props>()
const loading = defineModel<boolean>('loading', { default: false })

const route = useRoute()
// パスパラメータから年月を取得（必須パラメータとして扱う）
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

// 当月（ex. 入力日が8月だったら、7月）だったらremarks-editableをtrueにする
const isRemarksEditable = computed(() => {
  // 当月にするため1月ず前の月を比較
  const currentDate = dayjs().subtract(1, 'month')
  const inputDate = dayjs(`${year}-${month}-01`)
  return currentDate.isSame(inputDate, 'month')
})

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const reportEditStore = useReportEditStore()
const { updateRemarks, fetchConstructionFinancial } = reportEditStore

const fetchConstructionFinancialData = async () => {
  try {
    await fetchConstructionFinancial({ orderId, year, month })
  } catch (error) {
    console.error('データの取得に失敗:', error)
    showError('データの取得に失敗しました', 5000)
  }
}

const updateRemarksData = async (id: number, remarks: string) => {
  try {
    await updateRemarks(id, remarks)
  } catch (error) {
    console.error('備考欄の更新に失敗:', error)
    showError('備考欄の更新に失敗しました', 5000)
  }
}

const editRemarks = async (id: number) => {
  const remarks =
    props.records.find((record) => record.id === id)?.remarks || ''
  loading.value = true
  await updateRemarksData(id, remarks)
  await fetchConstructionFinancialData()
  loading.value = false
}
</script>

<template>
  <UiReportsEditTable
    :records
    :loading
    :remarks-editable="isRemarksEditable"
    @edit-remarks="editRemarks"
  />
</template>
