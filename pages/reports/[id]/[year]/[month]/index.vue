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
const year = route.params.year as string
const month = route.params.month as string

// 年月の妥当性チェックと自動リダイレクト
useYearMonthRedirect(year, month, `/reports/${route.params.id}/{year}/{month}`)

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
</script>

<template>
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          {{ reportName }} の完成未成報告書詳細
        </span>
      </v-card-title>

      <div v-if="isCompleted" class="mb-4">
        <v-alert
          text="ステータスが「完成」のため、編集できません。"
          type="warning"
          variant="tonal"
        />
      </div>

      <div class="mb-4">
        <UiReportsEditProcessButtons :is-completed />
      </div>

      <div class="mb-8">
        <ContainersReportsEditTable />
      </div>

      <ContainersReportsEditButtons />
    </v-card-item>

    <v-card-item>
      <v-card-subtitle class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          仕掛処理後の完成未成報告書詳細
        </span>
      </v-card-subtitle>

        <ContainersReportsEditInspectionTable />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      戻る
    </v-btn>
  </div>
</template>
