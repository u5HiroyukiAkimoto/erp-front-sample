<script setup lang="ts">
import { useYearMonthRedirect } from '~/composables/reports/use-date-validation'

const route = useRoute()
const year = route.params.year as string
const month = route.params.month as string
const orderId = route.params.order_id as string

useYearMonthRedirect(
  year,
  month,
  `/reports/${orderId}/${year}/${month}/unpaid/withdrawal`
)

// 当月チェックとリダイレクト
const { redirectIfNotCurrentMonth } = useCurrentMonthValidation()

const reportEditStore = useReportEditStore()
const { pendingRecords } = storeToRefs(reportEditStore)
const { fetchConstructionFinancial } = reportEditStore

// MEMO: definePageMetaだとuseRouteが使えないためonMountedで設定
onMounted(async () => {
  // 当月でない場合はリダイレクト
  const shouldRedirect = redirectIfNotCurrentMonth(year, month, orderId)
  if (shouldRedirect) return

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
      title: '未払引き去り処理',
    },
  ]

  await fetchConstructionFinancialData()
})

const loading = ref(true)
const fetchConstructionFinancialData = async () => {
  loading.value = true
  try {
    await fetchConstructionFinancial({ orderId, year, month })
  } catch (error) {
    console.error('データの取得に失敗:', error)
    useSnackbarStore().showError('データの取得に失敗しました', 5000)
  }
  loading.value = false
}

const reportName = computed(
  () => `オーダーID: ${pendingRecords.value[0]?.orderId}`
)
</script>

<template>
  <v-card class="mb-6" variant="text">
    <v-card-item>
      <v-card-title class="mb-4">
        <div class="text-h5 font-weight-bold">{{ reportName }}</div>
        <div class="text-subtitle-1 text-grey-darken-1">未払引き去り処理</div>
      </v-card-title>

      <!-- データテーブルセクション -->
      <v-card class="mb-12" variant="text">
        <v-card-title class="mb-4">
          <v-icon class="mr-2" color="primary-dark">mdi-table</v-icon>
          完成未成報告書詳細
        </v-card-title>
        <ContainersReportsEditUnpaidTable :loading />
      </v-card>

      <!-- 未払処理セクション -->
      <v-card class="mb-12" variant="text">
        <v-card-title class="mb-4">
          <v-icon class="mr-2" color="primary-dark"
            >mdi-credit-card-outline</v-icon
          >
          未払引き去り処理
        </v-card-title>

        <div class="mb-6">
          <ContainersReportsEditUnpaidWithdrawalLimit :loading />
        </div>

        <ContainersReportsEditUnpaidWithdrawalList :loading />
      </v-card>

      <div>
        <ContainersReportsEditUnpaidWithdrawalButtons :loading />
      </div>
    </v-card-item>
  </v-card>
</template>
