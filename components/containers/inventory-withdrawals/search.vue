<script setup lang="ts">
import dayjs from 'dayjs'

const router = useRouter()
const inventoryStore = useInventoryStore()
const { fetchInventories } = inventoryStore
const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>()

// デフォルト値（前月の開始日）
const getDefaultRecordingStart = () => {
  return dayjs().subtract(1, 'month').startOf('month').format('YYYY-MM-DD')
}

// クエリパラメータから値を取得、なければデフォルト値
const recordingStart = ref<string>(
  (router.currentRoute.value.query['recording-start'] as string) ||
    getDefaultRecordingStart()
)

const reFetchInventories = async () => {
  try {
    fetching.value = true

    // 選択された月の開始日と終了日を計算
    const startDate = dayjs(recordingStart.value)
    const endDate = startDate.endOf('month')

    const query = {
      'recording-start': startDate.format('YYYY-MM-DD'),
      'recording-end': endDate.format('YYYY-MM-DD'),
    }

    await fetchInventories(query)
  } catch (error) {
    handleApiError(error, '在庫データの再取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const onSearch = async () => {
  const startDate = dayjs(recordingStart.value).format('YYYY-MM-DD')
  // URLクエリパラメータを更新
  const queryParams = new URLSearchParams({
    'recording-start': startDate,
    'recording-end': dayjs(startDate).endOf('month').format('YYYY-MM-DD'),
  }).toString()

  const newUrl = `${router.currentRoute.value.path}?${queryParams}`
  router.push(newUrl)
  await reFetchInventories()
}
</script>

<template>
  <UiInventoryWithdrawalsSearch
    v-model:recording-start="recordingStart"
    @submit="onSearch"
  />
</template>
