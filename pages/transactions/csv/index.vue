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

const jobStore = useJobStore()
const { getActiveJobs } = storeToRefs(jobStore)
const hasActiveCreditJob = computed(() =>
  getActiveJobs.value.some((j) => j.type === 'CREDIT_CSV')
)
const hasActiveDebitJob = computed(() =>
  getActiveJobs.value.some((j) => j.type === 'DEBIT_CSV')
)
</script>

<template>
  <!-- 入出金情報の登録ボタン -->
  <UiTransactionsCreateButtons />

  <div class="mb-4">
    <UiTransactionsCsvCardTemplateDownload />
  </div>

  <v-tabs
    v-model="tab"
    bg-color="gray-light"
    grow
    class="rounded-t-md"
    selected-class="isSelected"
    color="primaryDark"
  >
    <v-tab value="credits">入金</v-tab>
    <v-tab value="debits">出金</v-tab>
  </v-tabs>

  <v-tabs-window v-model="tab" class="border border-gray-light rounded-b-md">
    <v-tabs-window-item value="credits" class="m-2 p-2">
      <!-- OCR変換機能 -->
      <div class="mt-4">
        <ContainersTransactionsCsvCreditOcrConverter />
      </div>

      <v-divider class="my-6" />

      <div class="mb-4">
        <ContainersTransactionsCsvCreditImport />
      </div>

      <div class="mt-4">
        <v-alert type="info" variant="tonal" class="mb-4">
          直近の一括登録された入金データが表示されます。
        </v-alert>
        <v-alert v-if="hasActiveCreditJob" type="warning" variant="tonal">
          現在別の入金CSV取込ジョブが実行中です。完了次第、一覧に表示されます。
        </v-alert>
      </div>

      <ContainersTransactionsCsvCreditTable />
    </v-tabs-window-item>

    <v-tabs-window-item value="debits" class="m-2 p-2">
      <!-- OCR変換機能 -->
      <div class="mt-4">
        <ContainersTransactionsCsvDebitOcrConverter />
      </div>

      <v-divider class="my-6" />

      <div class="mb-4">
        <ContainersTransactionsCsvDebitImport />
      </div>

      <div class="mt-4">
        <v-alert type="info" variant="tonal" class="mb-4">
          直近の一括登録された出金データが表示されます。
        </v-alert>
        <v-alert v-if="hasActiveDebitJob" type="warning" variant="tonal">
          現在別の出金CSV取込ジョブが実行中です。完了次第、一覧に表示されます。
        </v-alert>
      </div>

      <ContainersTransactionsCsvDebitTable />
    </v-tabs-window-item>
  </v-tabs-window>
</template>
