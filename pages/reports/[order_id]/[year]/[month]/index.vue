<script setup lang="ts">
import { useYearMonthRedirect } from '~/composables/reports/use-date-validation'

definePageMeta({
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
      href: '/reports',
    },
    {
      title: '完成未成報告書詳細',
    },
  ],
})

const route = useRoute()
// パスパラメータから年月を取得（必須パラメータとして扱う）
const orderId = route.params.order_id as string
const year = route.params.year as string
const month = route.params.month as string

// 年月の妥当性チェックと自動リダイレクト
useYearMonthRedirect(year, month, `/reports/${orderId}/{year}/{month}`)

const router = useRouter()
const safeBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const reportEditStore = useReportEditStore()
const {
  pendingRecords,
  completedRecords,
  hasPendingRecords,
  hasCompletedRecords,
} = storeToRefs(reportEditStore)
const { fetchConstructionFinancial, resetStore } = reportEditStore

// ページ読み込み時にデータを取得
const loading = ref(true)
onMounted(async () => {
  await fetchConstructionFinancialData()
})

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

onUnmounted(() => {
  resetStore()
})

// 工事名は最初のレコードから取得（全レコードで同じorder_idのため）
const orderName = computed(() => {
  const firstRecord = pendingRecords.value[0] || completedRecords.value[0]
  return firstRecord ? `工事ID: ${firstRecord.orderId}` : '工事情報なし'
})
</script>

<template>
  <UiLoading :is-fetching="loading" />

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          {{ orderName }} の完成未成報告書詳細
        </span>
      </v-card-title>

      <div v-if="!hasPendingRecords" class="mb-4">
        <v-alert
          text="仕掛処理前のレコードがありません。"
          type="info"
          variant="tonal"
        />
      </div>

      <div v-if="hasPendingRecords" class="mb-4">
        <div class="mb-4">
          <UiReportsEditProcessButtons />
        </div>

        <div class="mb-8">
          <div class="mb-4">
            <h4
              class="text-lg font-semibold text-gray-800 flex items-center gap-2"
            >
              <v-icon icon="mdi-clipboard-list" color="primary" size="20" />
              未成工事一覧
            </h4>
          </div>

          <ContainersReportsEditTable :records="pendingRecords" />
        </div>

        <ContainersReportsEditButtons />
      </div>
    </v-card-item>

    <v-card-item v-if="hasCompletedRecords">
      <div class="mb-8">
        <div class="mb-4">
          <h4
            class="text-lg font-semibold text-gray-800 flex items-center gap-2"
          >
            <v-icon icon="mdi-clipboard-list" color="primary" size="20" />
            未成工事一覧 仕掛り処理後
          </h4>
        </div>

        <ContainersReportsEditTable :records="completedRecords" />
      </div>

      <div class="mb-8">
        <ContainersReportsWorkInProgressDetails />
      </div>
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      戻る
    </v-btn>
  </div>
</template>
