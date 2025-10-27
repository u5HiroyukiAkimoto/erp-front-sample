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

const isSearch = computed(() => {
  console.log('is search')
  return true
})
</script>

<template>
  <UiLoading :is-fetching="fetching" />
  <v-card class="mb-4">
    <v-card-item>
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
        />
      </div>
    </v-card-item>
  </v-card>
</template>
