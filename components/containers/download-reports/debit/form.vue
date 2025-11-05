<script setup lang="ts">
import dayjs from 'dayjs'
import type { ReportDebitData } from '@/stores/download-reports/types'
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

const items: ReportDebitData = {
  createdAt: '2025-09-01',
  summary: {
    amountWithTax: 1100000,
    offsetAmount: 100,
    mutualAidAmount: 200,
    subtractedAmount: 1099700,
  },
  details: [
    {
      id: 1,
      no: 1,
      hasMutualAid: true,
      categoryId: 3,
      categoryName: '外注',
      supplierId: 1,
      supplierCode: 1001,
      supplierName: '取引先1',
      amountWithTax: 110000,
      offsetAmount: null,
      mutualAidAmount: null,
      subtractedAmount: 110000,
      expectedDebitDate: '2025-09-20',
      remarks: '備考1',
    },
    {
      id: 2,
      no: 2,
      hasMutualAid: false,
      categoryId: 3,
      categoryName: '外注',
      supplierId: 2,
      supplierCode: 1002,
      supplierName: '取引先2',
      amountWithTax: 220000,
      offsetAmount: null,
      mutualAidAmount: null,
      subtractedAmount: 220000,
      expectedDebitDate: '2025-09-20',
      remarks: '備考2',
    },
    {
      id: 3,
      no: 3,
      hasMutualAid: false,
      categoryId: 4,
      categoryName: '材料',
      supplierId: 2,
      supplierCode: 1002,
      supplierName: '取引先2',
      amountWithTax: 330000,
      offsetAmount: 100,
      mutualAidAmount: null,
      subtractedAmount: 329900,
      expectedDebitDate: '2025-09-20',
      remarks: '備考3',
    },
    {
      id: 4,
      no: 4,
      hasMutualAid: false,
      categoryId: 4,
      categoryName: '材料',
      supplierId: 2,
      supplierCode: 1002,
      supplierName: '取引先2',
      amountWithTax: 440000,
      offsetAmount: null,
      mutualAidAmount: 200,
      subtractedAmount: 439800,
      expectedDebitDate: '2025-09-30',
      remarks: '備考4',
    },
  ],
}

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
      <p>作成日：{{ dayjs(items.createdAt).format('YYYY年MM月DD日') }}</p>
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
