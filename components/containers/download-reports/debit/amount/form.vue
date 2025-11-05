<script setup lang="ts">
import dayjs from 'dayjs'
import type { DownloadReportAmountData } from '@/stores/download-reports/types'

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

const items: DownloadReportAmountData = {
  created_at: '2025-09-01',
  outsourcing: {
    summary: {
      amount_pre_tax: 150000,
      amount_with_tax: 165000,
    },
    details: [
      {
        id: 1,
        no: 1,
        has_mutual_aid: true,
        category_id: 3,
        category_name: '外注',
        supplier_id: 1,
        supplier_code: 1001,
        supplier_name: '取引先1',
        amount_pre_tax: 100000,
        amount_with_tax: 110000,
        expected_debit_date: '2025-09-20',
        remarks: '備考1',
      },
      {
        id: 2,
        no: 2,
        has_mutual_aid: false,
        category_id: 3,
        category_name: '外注',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 30000,
        amount_with_tax: 33000,
        expected_debit_date: '2025-09-20',
        remarks: '備考2',
      },
      {
        id: 3,
        no: 3,
        has_mutual_aid: false,
        category_id: 3,
        category_name: '外注',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 20000,
        amount_with_tax: 22000,
        expected_debit_date: '2025-09-30',
        remarks: '備考3',
      },
    ],
  },
  materials: {
    summary: {
      amount_pre_tax: 150000,
      amount_with_tax: 165000,
    },
    details: [
      {
        id: 4,
        no: 1,
        has_mutual_aid: true,
        category_id: 4,
        category_name: '材料',
        supplier_id: 1,
        supplier_code: 1001,
        supplier_name: '取引先1',
        amount_pre_tax: 100000,
        amount_with_tax: 110000,
        expected_debit_date: '2025-09-20',
        remarks: '備考4',
      },
      {
        id: 5,
        no: 2,
        has_mutual_aid: false,
        category_id: 4,
        category_name: '材料',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 30000,
        amount_with_tax: 33000,
        expected_debit_date: '2025-09-20',
        remarks: '備考5',
      },
      {
        id: 6,
        no: 3,
        has_mutual_aid: false,
        category_id: 4,
        category_name: '材料',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 20000,
        amount_with_tax: 22000,
        expected_debit_date: '2025-09-30',
        remarks: '備考6',
      },
    ],
  },
  advance: {
    summary: {
      amount_pre_tax: 150000,
      amount_with_tax: 165000,
    },
    details: [
      {
        id: 7,
        no: 1,
        has_mutual_aid: true,
        category_id: 5,
        category_name: '立替',
        supplier_id: 1,
        supplier_code: 1001,
        supplier_name: '取引先1',
        amount_pre_tax: 100000,
        amount_with_tax: 110000,
        expected_debit_date: '2025-09-20',
        remarks: '備考7',
      },
      {
        id: 8,
        no: 2,
        has_mutual_aid: false,
        category_id: 5,
        category_name: '立替',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 30000,
        amount_with_tax: 33000,
        expected_debit_date: '2025-09-20',
        remarks: '備考8',
      },
      {
        id: 9,
        no: 3,
        has_mutual_aid: false,
        category_id: 5,
        category_name: '立替',
        supplier_id: 2,
        supplier_code: 1002,
        supplier_name: '取引先2',
        amount_pre_tax: 20000,
        amount_with_tax: 22000,
        expected_debit_date: '2025-09-30',
        remarks: '備考9',
      },
    ],
  },
  summary: {
    amount_of_outsourcing: 165000,
    amount_of_materials: 165000,
    amount_of_advance: 165000,
    amount: 495000,
    sb_amount_of_outsourcing: 110000,
    sb_amount_of_materials: 110000,
    sb_amount_of_advance: 110000,
    sb_amount: 330000,
    not_sb_amount_of_outsourcing: 55000,
    not_sb_amount_of_materials: 55000,
    not_sb_amount_of_advance: 55000,
    not_sb_amount: 165000,
  },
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
        {{ selectedLocationName }} 支払先一覧（計上額）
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
      <UiDownloadReportsDebitAmountTable
        v-model="items"
        :loading="apiFetching"
      />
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
