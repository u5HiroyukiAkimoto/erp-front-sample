<script setup lang="ts">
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
const fetching = ref(true)

onMounted(async () => {
  await fetchReportsList()
})

const fetchReportsList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query

    if (Object.keys(query).length === 0) {
      // queryがない場合
    } else {
      // queryがある場合
    }
  } catch (err) {
    handleApiError(err, '報告書内容の取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const printReport = () => {
  window.print()
}

const isSearch = computed(() => {
  console.log('is search')
  return true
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
      recording-data="2025-08-01"
      :department-id="1"
      :location-id="15"
    />
  </div>
</template>
