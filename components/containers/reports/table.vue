<script setup lang="ts">
import type { ReportsData } from '~/components/containers/reports/types/index'
import dayjs from 'dayjs'
type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const reportStore = useReportStore()
const { reports, selectedRecords } = storeToRefs(reportStore)

const router = useRouter()
const onClickRow = (item: ReportsData) => {
  const [year, month]: string[] = dayjs(item.recordingDate)
    .format('YYYY-MM')
    .split('-')
  const orderId: number = item.orderId
  router.push(`/reports/${orderId}/${year}/${month}`)
}

const BASE_PER_PAGE = 25
</script>

<template>
  <UiReportsTable
    v-model="selectedRecords"
    :items="reports"
    :per-page="BASE_PER_PAGE"
    :loading
    @click="onClickRow"
  />
</template>
