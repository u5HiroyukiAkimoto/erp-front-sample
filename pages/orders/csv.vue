<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: 'オーダーID管理',
      to: '/orders',
    },
    {
      title: 'オーダーIDのCSVインポート',
      to: '/orders/csv',
    },
  ],
})

const router = useRouter()
const safeBack = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

const jobStore = useJobStore()
const { getActiveJobs } = storeToRefs(jobStore)

const hasActiveJob = computed(() =>
  getActiveJobs.value.some((j) => j.type === 'ORDER_CSV')
)
</script>

<template>
  <!-- <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay> -->

  <!-- オーダーID情報の登録ボタン -->
  <UiOrdersCreateButtons />

  <div class="mb-4">
    <UiCardInfo bg-color="primary-light" icon="mdi-file-delimited">
      <template #header>
        <p>専用のCSVファイルを作成してください</p>
      </template>
      <div class="flex justify-between flex-wrap items-center">
        <span>
          複数のオーダーIDをまとめて登録する場合は、専用CSVファイルが必要です。
        </span>
        <v-btn color="primaryDark" text="一括登録用CSVテンプレート">
          <template #prepend>
            <v-icon icon="mdi-download" color="white" />
          </template>
        </v-btn>
      </div>
    </UiCardInfo>
  </div>

  <div class="mb-4">
    <ContainersOrdersCsvImport />
  </div>

  <div class="mt-4">
    <v-alert type="info" variant="tonal" class="mb-4">
      直近の一括登録されたオーダーデータが表示されます。
    </v-alert>
    <v-alert v-if="hasActiveJob" type="warning" variant="tonal">
      現在別のオーダーCSV取込ジョブが実行中です。完了次第、一覧に表示されます。
    </v-alert>
  </div>

  <ContainersOrdersCsvTable />

  <div>
    <v-btn color="primaryDark" class="mt-4" @click="safeBack()">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      戻る
    </v-btn>
  </div>
</template>
