<script setup lang="ts">
import dayjs from 'dayjs'
import type { InspectionFormData } from '@/components/containers/reports/edit/inspection/types'

const route = useRoute()

// パスパラメータから年月を取得（必須パラメータとして扱う）
const year = route.params.year as string
const month = route.params.month as string

// 年月の妥当性チェック
const isValidDate = computed(() => {
  const yearNum = parseInt(year)
  const monthNum = parseInt(month)
  return (
    !isNaN(yearNum) &&
    !isNaN(monthNum) &&
    yearNum >= 2000 &&
    yearNum <= 2099 &&
    monthNum >= 1 &&
    monthNum <= 12
  )
})

// 無効な日付の場合は当月にリダイレクト
watchEffect(() => {
  if (!isValidDate.value) {
    const currentYear = dayjs().year().toString()
    const currentMonth = dayjs().month().toString()
    navigateTo(
      `/reports/${route.params.id}/${currentYear}/${currentMonth}/inspection/edit`
    )
  }
})

// MEMO: definePageMetaだとuseRouteが使えないためonMountedで設定
onMounted(async () => {
  route.meta.breadcrumbs = [
    {
      title: '完成未成報告書一覧',
      to: '/reports',
    },
    {
      title: '完成未成報告書詳細',
      to: `/reports/${route.params.id}/${year}/${month}`,
    },
    {
      title: '仕掛処理編集',
    },
  ]
})

const router = useRouter()
const safeBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const reportEditStore = useReportEditStore()
const { report, isCompleted } = storeToRefs(reportEditStore)

const reportName = computed(() => report.value?.orderName)

// ローディング状態
const isLoading = ref(false)

// 仕掛処理の保存
const handleInspectionSave = async (data: InspectionFormData) => {
  try {
    isLoading.value = true
    // TODO: API呼び出しの実装
    console.log('仕掛処理保存:', data)

    // 成功メッセージ
    const snackbarStore = useSnackbarStore()
    snackbarStore.showSuccess('仕掛処理を保存しました')

    // 詳細画面に戻る
    await navigateTo(`/reports/${route.params.id}/${year}/${month}`)
  } catch (error) {
    console.error('仕掛処理保存エラー:', error)
    const snackbarStore = useSnackbarStore()
    snackbarStore.showError('仕掛処理の保存に失敗しました')
  } finally {
    isLoading.value = false
  }
}

// キャンセル処理
const handleInspectionCancel = () => {
  // 詳細画面に戻る
  navigateTo(`/reports/${route.params.id}/${year}/${month}`)
}
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          {{ reportName }} の仕掛処理
        </span>
      </v-card-title>

      <div v-if="isCompleted" class="mb-4">
        <v-alert
          text="ステータスが「完成」のため、編集できません。"
          type="warning"
          variant="tonal"
        />
      </div>

      <div class="mb-8">
        <ContainersReportsEditTable />
      </div>

      <div class="mb-8">
        <ContainersReportsEditInspectionCard
          :report-data="report"
          :loading="isLoading"
          @save="handleInspectionSave"
          @cancel="handleInspectionCancel"
        />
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
