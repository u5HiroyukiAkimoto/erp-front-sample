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
const id = route.params.id as string
const year = route.params.year as string
const month = route.params.month as string

// 年月の妥当性チェックと自動リダイレクト
useYearMonthRedirect(year, month, `/reports/${id}/{year}/{month}`)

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

// ページ読み込み時にデータを取得
const loading = ref(true)
onMounted(async () => {
  try {
    await reportEditStore.fetchConstructionFinancials({ id, year, month })
  } catch (error) {
    console.error('データの取得に失敗しました:', error)
  } finally {
    loading.value = false
  }
})

// ページ離脱時にストアをリセット
onUnmounted(() => {
  reportEditStore.resetStore()
})

// 工事名は最初のレコードから取得（全レコードで同じorder_idのため）
const orderName = computed(() => {
  const firstRecord = pendingRecords.value[0] || completedRecords.value[0]
  return firstRecord ? `工事ID: ${firstRecord.orderId}` : '工事情報なし'
})
</script>

<template>
  <div v-if="loading" class="d-flex justify-center align-center py-8">
    <v-progress-circular indeterminate color="primary" />
    <span class="ml-4">データを読み込み中...</span>
  </div>

  <div v-else>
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
            <ContainersReportsEditTable :records="pendingRecords" />
          </div>

          <ContainersReportsEditButtons />
        </div>
      </v-card-item>

      <v-card-item v-if="hasCompletedRecords">
        <v-card-subtitle class="mb-2">
          <span class="border-l-4 border-primary-dark pl-2 mr-2">
            仕掛処理後の完成未成報告書詳細
          </span>
        </v-card-subtitle>

        <ContainersReportsEditInspectionTable :records="completedRecords" />
      </v-card-item>
    </v-card>

    <div>
      <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
        <v-icon left class="mr-2">mdi-arrow-left</v-icon>
        戻る
      </v-btn>
    </div>
  </div>
</template>
