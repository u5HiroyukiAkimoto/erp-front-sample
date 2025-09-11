<script setup lang="ts">
import { useYearMonthRedirect } from '~/composables/reports/use-date-validation'

const inspectionEditStore = useInspectionEditStore()
const { resetStore: resetInspectionEditStore, setInspection } =
  inspectionEditStore

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

useYearMonthRedirect(
  year,
  month,
  `/reports/${orderId}/${year}/${month}/inspection/edit`
)

// 当月チェックとリダイレクト
const { redirectIfNotCurrentMonth } = useCurrentMonthValidation()

onMounted(async () => {
  // 当月でない場合はリダイレクト
  const shouldRedirect = redirectIfNotCurrentMonth(year, month, orderId)
  if (shouldRedirect) return

  // MEMO: definePageMetaだとuseRouteが使えないためonMountedで設定
  route.meta.breadcrumbs = [
    {
      title: '完成未成報告書一覧',
      to: '/reports',
    },
    {
      title: '完成未成報告書詳細',
      to: `/reports/${orderId}/${year}/${month}`,
    },
    {
      title: '仕掛処理編集',
    },
  ]
  resetInspectionEditStore()
  await fetchConstructionFinancialData()
  if (processedRecords.value.length > 0) {
    setInspection(processedRecords.value[0])
  }
})

const reportEditStore = useReportEditStore()
const { sourceRecords, processedRecords } = storeToRefs(reportEditStore)
const { fetchConstructionFinancial } = reportEditStore

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore

const loading = ref(false)
const fetchConstructionFinancialData = async () => {
  loading.value = true
  try {
    await fetchConstructionFinancial({
      orderId,
      year,
      month,
    })
  } catch (error) {
    console.error('データの取得に失敗:', error)
    showError('データの取得に失敗しました', 5000)
  }
  loading.value = false
}

const reportName = computed(
  () => `オーダーID: ${sourceRecords.value[0]?.orderCode || ''}`
)
</script>

<template>
  <v-card class="mb-6" variant="text">
    <v-card-item>
      <v-card-title class="mb-4">
        <div class="text-h5 font-weight-bold">{{ reportName }}</div>
        <div class="text-subtitle-1 text-grey-darken-1">仕掛処理</div>
      </v-card-title>

      <!-- データテーブルセクション -->
      <v-card class="m-2 mb-12" variant="text">
        <v-card-title>
          <v-icon class="mr-2" color="primary-dark">mdi-table</v-icon>
          完成未成報告書詳細
        </v-card-title>
        <ContainersReportsEditInspectionTable :loading />
      </v-card>

      <!-- 仕掛処理セクション -->
      <v-card class="mb-4" variant="text">
        <v-card-title>
          <v-icon class="mr-2" color="primary-dark">mdi-hammer-wrench</v-icon>
          仕掛処理
        </v-card-title>
        <v-card-text class="pa-4">
          <ContainersReportsEditInspectionForm :loading />
        </v-card-text>
      </v-card>
    </v-card-item>
  </v-card>
</template>
