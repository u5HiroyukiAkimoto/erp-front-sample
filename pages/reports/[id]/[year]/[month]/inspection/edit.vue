<script setup lang="ts">
import dayjs from 'dayjs'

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

const reportEditStore = useReportEditStore()
const { report, isCompleted } = storeToRefs(reportEditStore)

const reportName = computed(() => report.value?.orderName)
</script>

<template>
  <!-- メインカード -->
  <v-card class="mb-6" variant="text">
    <v-card-item>
      <!-- ヘッダー -->
      <v-card-title class="mb-4">
        <div class="text-h5 font-weight-bold">{{ reportName }}</div>
        <div class="text-subtitle-1 text-grey-darken-1">仕掛処理</div>
      </v-card-title>

      <!-- 完成状態の警告 -->
      <div v-if="isCompleted" class="mb-6">
        <v-alert
          text="ステータスが「完成」のため、編集できません。"
          type="warning"
          variant="tonal"
          icon="mdi-alert"
        />
      </div>

      <!-- データテーブルセクション -->
      <v-card class="m-2 mb-12 p-4" elevation="3">
        <v-card-title>
          <v-icon class="mr-2" color="primary-dark">mdi-table</v-icon>
          完成未成報告書詳細
        </v-card-title>
        <v-card-text class="pa-4">
          <ContainersReportsEditTable />
        </v-card-text>
      </v-card>

      <!-- 仕掛処理セクション -->
      <v-card class="mb-4" variant="text">
        <v-card-title>
          <v-icon class="mr-2" color="primary-dark">mdi-hammer-wrench</v-icon>
          仕掛処理
        </v-card-title>
        <v-card-text class="pa-4">
          <ContainersReportsEditInspectionCard />
        </v-card-text>
      </v-card>
    </v-card-item>
  </v-card>
</template>
