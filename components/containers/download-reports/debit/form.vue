<script setup lang="ts">
import dayjs from 'dayjs'
import type { DownloadReportDebitData } from '@/stores/download-reports/types'
const { handleApiError } = useApiErrorHandling()

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)

type Props = {
  recordingData: string | Date
  departmentId: number | null
  locationId: number | null
}

onMounted(async () => {
  fetching.value = true
  await Promise.all([fetchDepartmentList(), fetchLocationList()])
  fetching.value = false
})

const { recordingData, departmentId, locationId } = defineProps<Props>()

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
  if (!departments.value.length || departmentId === null) return ''
  const dept = departments.value.find((d) => d.id === departmentId)
  return dept ? dept.name : ''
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

const items: DownloadReportDebitData[] = [
  {
    itemNum: 1,
    isMutualAid: true,
    category: '1',
    payee: '支払先名支払先名',
    billingAmount: 5000,
    offsetAmount: 2000,
    mutualAidFee: 2000,
    netAmount: 2000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 2,
    isMutualAid: true,
    category: '2',
    payee: '支払先名支払先名',
    billingAmount: 3000,
    offsetAmount: 400,
    mutualAidFee: 1000,
    netAmount: 4000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 3,
    isMutualAid: true,
    category: '2',
    payee: '支払先名支払先名',
    billingAmount: 3000,
    offsetAmount: 400,
    mutualAidFee: 1000,
    netAmount: 4000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
  {
    itemNum: 4,
    isMutualAid: true,
    category: '3',
    payee: '支払先名支払先名',
    billingAmount: 3000,
    offsetAmount: 400,
    mutualAidFee: 1000,
    netAmount: 4000,
    paymentDueDate: '2025/10/31',
    remarks: '備考欄備考欄',
  },
]

const fetching = defineModel<boolean>()
const apiFetching = computed(() => fetching.value || isSubmitting.value)

const onSubmit = async () => {
  try {
    isSubmitting.value = true
    showSuccess('報告書内容を更新しました')
  } catch (err) {
    handleApiError(err, '報告書内容の更新に失敗しました。')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="apiFetching" />
  <div class="flex justify-between items-start mb-4">
    <div class="text-left">
      <p class="text-lg font-bold">
        {{ dayjs(recordingData).format('YYYY年MM月分') }}
        {{ selectedLocationName }} 支払先一覧・互助会会費
      </p>
    </div>
    <div class="text-right text-sm leading-tight">
      <p>
        <b>部門：{{ selectedDepartmentName }}</b>
      </p>
      <p>作成日：{{ dayjs().format('YYYY年MM月DD日') }}</p>
    </div>
  </div>

  <form @submit.prevent="onSubmit">
    <div class="mb-6">
      <UiDownloadReportsDebitTable v-model="items" :loading="apiFetching" />
    </div>
  </form>

  <div class="flex justify-center gap-8 mt-8 no-print">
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

<style scoped>
@media print {
  body {
    background: white;
  }
  .no-print {
    display: none !important;
  }
}
</style>
