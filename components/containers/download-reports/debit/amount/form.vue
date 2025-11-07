<script setup lang="ts">
import dayjs from 'dayjs'
const { handleApiError } = useApiErrorHandling()
const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)
const router = useRouter()

const reportDebitAmountStore = useReportDebitAmountStore()
const { updateReportAmount, fetchReportAmount } = reportDebitAmountStore
const { reportAmounts } = storeToRefs(reportDebitAmountStore)
const { isTwoMonthsBefore } = useReportsEditingPeriod()

type Props = {
  recordingData: string | Date
  departmentIds: number[] | null
  locationId: number | null
}

onMounted(async () => {
  fetching.value = true
  await Promise.all([fetchDepartmentList(), fetchLocationList()])
  fetching.value = false
})

const { recordingData, departmentIds, locationId } = defineProps<Props>()

const departmentStore = useDepartmentStore()
const { fetchDepartments } = departmentStore
const { departments } = storeToRefs(departmentStore)

const fetchDepartmentList = async () => {
  try {
    await fetchDepartments()
  } catch (error) {
    handleApiError(error, '部門データの取得に失敗しました。')
  }
}

const selectedDepartmentName = computed(() => {
  if (!departments.value.length || !departmentIds || departmentIds.length === 0)
    return ''

  const names = departments.value
    .filter((d) => departmentIds.includes(d.id))
    .map((d) => d.name)

  return names.join('、') // 「、」区切りで表示
})

const locationStore = useLocationStore()
const { fetchLocations } = locationStore
const { locations } = storeToRefs(locationStore)

const fetchLocationList = async () => {
  try {
    await fetchLocations()
  } catch (error) {
    handleApiError(error, '拠点データの取得に失敗しました。')
  }
}

const selectedLocationName = computed(() => {
  if (!locations.value.length || locationId === null) return ''
  const lc = locations.value.find((l) => l.id === locationId)
  return lc ? lc.name : ''
})

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  try {
    const query = router.currentRoute.value.query
    isSubmitting.value = true

    await updateReportAmount()

    showSuccess('報告書内容を更新しました')
    await new Promise((resolve) => setTimeout(resolve, 1000))
    await fetchReportAmount(query)
  } catch (err) {
    handleApiError(err, '報告書内容の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <div class="mb-4 no-print">
    <v-alert
      v-if="isTwoMonthsBefore(recordingData.toString())"
      type="warning"
      variant="tonal"
    >
      閲覧のみのデータです。
    </v-alert>
  </div>
  <div id="print-target">
    <div class="flex justify-between items-start mb-4">
      <div class="text-left">
        <p class="text-lg font-bold">
          {{ dayjs(recordingData).format('YYYY年MM月分') }}
          {{ selectedLocationName }} 支払先一覧（計上額）
        </p>
      </div>
      <div class="text-right text-sm leading-tight">
        <p>
          <b>部門：{{ selectedDepartmentName }}</b>
        </p>
        <p>
          作成日：{{ dayjs(reportAmounts.createdAt).format('YYYY年MM月DD日') }}
        </p>
      </div>
    </div>
    <form @submit.prevent="onSubmit">
      <div class="mb-6">
        <UiDownloadReportsDebitAmountTable
          v-model="reportAmounts"
          :no-editable="isTwoMonthsBefore(recordingData.toString())"
          :loading="apiFetching"
        />
      </div>
    </form>
  </div>

  <div
    v-if="!isTwoMonthsBefore(recordingData.toString())"
    class="flex justify-center gap-8 mt-8 no-print"
  >
    <v-btn
      :disabled="apiFetching"
      color="primaryDark"
      type="submit"
      size="large"
      @click="onSubmit"
    >
      更新
    </v-btn>
  </div>
</template>
