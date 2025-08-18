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
const { reports, selected } = storeToRefs(reportStore)
const { changeSelectList } = reportStore

const router = useRouter()
const onClickRow = (item: ReportsData) => {
  const [year, month]: string[] = dayjs(item.recordingDate)
    .format('YYYY-MM')
    .split('-')
  const orderId: number = item.orderId
  router.push(`/reports/${orderId}/${year}/${month}`)
}

const changeSelected = (newList: number[]) => {
  changeSelectList(newList)
}

const BASE_PER_PAGE = 25
</script>

<template>
  <UiReportsTable
    :items="reports"
    :per-page="BASE_PER_PAGE"
    :loading
    :selected-list="selected"
    @click="onClickRow"
    @update:selected-list="changeSelected"
  />
</template>
