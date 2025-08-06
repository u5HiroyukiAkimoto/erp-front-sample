<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '完成未成報告書一覧',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const reportStore = useReportStore()
const { fetchReport, reports } = reportStore

const fetching = ref(false)

onMounted(async () => {
  await fetchReportList()
})

const isCompletionReportOnly = computed(() => {
  return (
    reports.filter((obj) => obj.status === '完成').length !== reports.length
  )
})
const isCancelCompletionReportOnly = computed(() => {
  return (
    reports.filter((obj) => obj.status === '未成').length !== reports.length
  )
})

const fetchReportList = async () => {
  fetching.value = true
  try {
    // クエリパラメータがあればそれを渡す
    await fetchReport(router.currentRoute.value.query)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <div>
    <div class="mb-4">
      <ContainersReportsSearch v-model="fetching" />
    </div>

    <div class="mb-4">
      <ContainersReportsTable :loading="fetching" />
    </div>
    <div class="mb-4 text-right">
      <v-btn
        color="success"
        variant="flat"
        prepend-icon="mdi-pencil"
        class="mr-4"
        :disabled="isCancelCompletionReportOnly"
      >
        完成報告する
      </v-btn>
      <v-btn
        color="success"
        variant="flat"
        prepend-icon="mdi-pencil"
        :disabled="isCompletionReportOnly"
      >
        完成報告を取り消す
      </v-btn>
    </div>
  </div>
</template>
