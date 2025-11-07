<script setup lang="ts">
import { initialReportAmountData } from '~/stores/download-reports/debit/amount'
definePageMeta({
  pageIcon: 'mdi-file-download',
  breadcrumbs: [
    {
      title: '入出金報告書 支払先計上額',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()
const route = useRoute()
const fetching = ref(true)

const reportDebitAmountStore = useReportDebitAmountStore()
const { fetchReportAmount, updateReportAmount } = reportDebitAmountStore

onMounted(async () => {
  await fetchReportsDebitAmountList()
})

const fetchReportsDebitAmountList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query

    if (Object.keys(query).length === 0) {
      updateReportAmount()
    } else {
      fetchReportAmount(query)
    }
  } catch (err) {
    handleApiError(err, '報告書内容の取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const recordingDate = computed(() => {
  const q = route.query['recording-date']
  return typeof q === 'string' ? q : ''
})

const departmentIds = computed(() => {
  const q = route.query['department-ids']
  if (Array.isArray(q)) {
    return q.map((id) => Number(id)).filter((n) => !isNaN(n))
  } else if (typeof q === 'string') {
    const num = Number(q)
    return isNaN(num) ? null : [num]
  }
  return null
})

const locationId = computed(() => {
  const q = route.query['location-id']
  const num = Number(q)
  return isNaN(num) ? null : num
})

const printReport = () => {
  window.print()
}

const isSearch = computed(() => {
  const { reportAmounts } = reportDebitAmountStore
  return reportAmounts.createdAt !== initialReportAmountData.createdAt
})
</script>

<template>
  <UiLoading :is-fetching="fetching" />
  <div class="flex justify-end items-center gap-2 mb-4">
    <ContainersBranchesCsvDownload />
    <v-btn color="primaryDark" type="button" @click="printReport">
      <template #append>
        <v-icon icon="mdi-printer" color="white" />
      </template>
      印刷/PDFで出力する
    </v-btn>
  </div>

  <div class="mb-4">
    <ContainersDownloadReportsDebitAmountSearch v-model="fetching" />
  </div>

  <div class="mb-4">
    <v-alert
      v-if="!isSearch"
      text="検索項目全てを入力し検索してください。"
      type="warning"
      variant="tonal"
    />
  </div>

  <div class="mb-4">
    <ContainersDownloadReportsDebitAmountForm
      v-if="isSearch"
      v-model="fetching"
      :recording-data="recordingDate"
      :department-ids="departmentIds"
      :location-id="locationId"
    />
  </div>
</template>
