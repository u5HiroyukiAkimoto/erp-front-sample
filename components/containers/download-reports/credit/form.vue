<script setup lang="ts">
import dayjs from 'dayjs'
const { handleApiError } = useApiErrorHandling()

const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore
const isSubmitting = ref(false)
const router = useRouter()

const reportCreditStore = useReportCreditStore()
const { updateReportCredit, fetchReportCredit } = reportCreditStore
const { reportCredits } = storeToRefs(reportCreditStore)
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
  if (
    !departments.value.length ||
    !departmentIds ||
    (Array.isArray(departmentIds) && departmentIds.length === 0)
  ) {
    return ''
  }

  // departmentIds が配列の場合
  const ids = Array.isArray(departmentIds) ? departmentIds : [departmentIds]

  const names = departments.value
    .filter((d) => ids.includes(d.id))
    .map((d) => d.name)

  return names.length > 0 ? names.join('、') : ''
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

    await updateReportCredit()

    showSuccess('報告書内容を更新しました')
    await new Promise((resolve) => setTimeout(resolve, 1000))
    await fetchReportCredit(query)
  } catch (err) {
    handleApiError(err, '報告書内容の更新に失敗しました。')
  } finally {
    window.location.reload()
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
          {{ selectedLocationName }} 入金先一覧
        </p>
      </div>
      <div class="text-right text-sm leading-tight">
        <p>
          <b>部門：{{ selectedDepartmentName }}</b>
        </p>
        <p>
          作成日：{{ dayjs(reportCredits.createdAt).format('YYYY年MM月DD日') }}
        </p>
      </div>
    </div>

    <form @submit.prevent="onSubmit">
      <div class="mb-6">
        <UiDownloadReportsCreditTable
          v-model="reportCredits"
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

<style>
@media print {
  /* ==== ページ設定 ==== */
  @page {
    size: A4 landscape;
    margin: 12mm;
  }

  /* ==== 全体設定 ==== */
  html,
  body {
    transform: scale(0.95);
    transform-origin: top left;
    overflow: hidden !important; /* 横スクロール防止 */
    background: white;
  }

  body * {
    visibility: hidden;
  }

  #print-target,
  #print-target * {
    visibility: visible;
  }

  #print-target {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    overflow: visible !important;
    background: white;
  }

  /* ==== ヘッダー・ナビ等非表示 ==== */
  header,
  nav,
  aside,
  .v-navigation-drawer,
  .v-app-bar,
  .no-print {
    display: none !important;
    visibility: hidden !important;
  }

  /* ==== Vuetify系 input調整 ==== */
  .v-input__control,
  .v-field,
  .v-field__input,
  .v-field__overlay,
  .v-field__outline,
  .v-field__outline__start,
  .v-field__outline__notch,
  .v-field__outline__end {
    border: none !important;
    box-shadow: none !important;
    background: transparent !important;
  }

  /* placeholder 非表示 */
  input::placeholder,
  textarea::placeholder {
    color: transparent !important;
  }

  /* v-number-input: 数字右寄せ */
  .v-number-input input {
    text-align: right !important;
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* v-text-field: 枠線・padding削除、折り返し可 */
  .v-text-field input {
    text-align: left !important;
    border: none !important;
    padding: 0 !important;
    background: transparent !important;
    white-space: normal !important;
    word-break: break-word !important;
  }

  /* ラベル・補足削除 */
  .v-field__label,
  .v-input__details {
    display: none !important;
  }

  /* ==== テーブル調整 ==== */
  table,
  .v-table,
  .v-data-table {
    table-layout: fixed !important;
    width: 100% !important;
    border-collapse: collapse !important;
    word-wrap: break-word !important;
    overflow: hidden !important;
  }

  th,
  td {
    border: 1px solid #444 !important;
    padding: 4px 8px !important;
    font-size: 12px !important;
    vertical-align: middle !important;
    white-space: normal !important;
    word-break: break-word !important;
  }

  /* テキスト折り返し */
  .v-data-table__td,
  .v-data-table__th {
    overflow-wrap: break-word !important;
    white-space: normal !important;
    word-break: break-word !important;
  }

  /* スクロールバー削除を印刷専用の範囲だけに限定 */
  #print-target ::-webkit-scrollbar {
    display: none !important;
  }

  /* 行分割制御 */
  tr {
    page-break-inside: avoid !important;
  }
}
</style>
