<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: 'CSVインポート',
    },
  ],
})

// タブ制御: 'credits' | 'debits'
const tab = ref<'credits' | 'debits'>('credits')

// ページ表示時に直前のcreditジョブ結果をテーブルに表示するための処理
const creditStore = useCreditCsvStore()
const jobStore = useJobStore()
const { getUploadTargetRecords } = creditStore
const { getJobsFromCookie } = useJobCookies()
const hasActiveCreditJob = ref(false)

// 直近に登録したcreditジョブがあれば、ジョブがアクティブでない場合に結果を取得して表示する
onMounted(async () => {
  // cookie から保存されているアクティブジョブを取得（useJobCookies はアクティブのみを保存する設計）
  const jobsInCookie = getJobsFromCookie()

  // 同種のcreditジョブが現在実行中かどうかを判定
  const activeCreditJobs = jobStore.getActiveJobs.filter(
    (j) => j.type === 'CREDIT_CSV'
  )
  if (activeCreditJobs.length > 0) {
    hasActiveCreditJob.value = true
    return
  }

  // cookie に残っている最新の CREDIT_CSV ジョブを探す
  const creditJobs = jobsInCookie.filter((j) => j.type === 'CREDIT_CSV')
  if (creditJobs.length === 0) return

  // 最新のジョブを選択 (createdAt でソート)
  creditJobs.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  const latest = creditJobs[0]

  try {
    await getUploadTargetRecords(latest.jobId)
  } catch (e) {
    // エラーは既存のスナックバー等でハンドリングされる想定のためここではログのみ
    console.error('getUploadTargetRecords error', e)
  }
})
</script>

<template>
  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div v-if="true" class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>

  <div class="mb-4">
    <UiTransactionsCsvCardOcrNotice />
  </div>

  <div v-if="hasActiveCreditJob" class="mb-4">
    <UiAlert type="info">
      現在別の入金CSV取込ジョブが実行中です。完了次第、一覧に表示されます。
    </UiAlert>
  </div>

  <v-tabs
    v-model="tab"
    bg-color="gray-light"
    grow
    class="rounded-t-md"
    selected-class="isSelected"
  >
    <v-tab value="credits">入金</v-tab>
    <v-tab value="debits">出金</v-tab>
  </v-tabs>

  <v-tabs-window v-model="tab">
    <v-tabs-window-item value="credits">
      <div class="mb-4">
        <ContainersTransactionsCsvCreditImport />
      </div>
      <div class="mb-4">
        <ContainersTransactionsCsvCreditTable />
      </div>
    </v-tabs-window-item>
  </v-tabs-window>
</template>
