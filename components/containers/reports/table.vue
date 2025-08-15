<script setup lang="ts">
import type { ReportsData } from '~/components/containers/reports/types/index'
import dayjs from 'dayjs'
type Props = {
  loading?: boolean
  selectedList: number[]
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)

const router = useRouter()
const onClickRow = (item: ReportsData) => {
  const [year, month]: string[] = dayjs(item.recordingDate)
    .format('YYYY-MM')
    .split('-')
  const orderId: number = item.orderId
  router.push(`/reports/${orderId}/${year}/${month}`)
}

type Emit = {
  'update:selected-list': [selectedList: number[]]
}

const emit = defineEmits<Emit>()

const changeSelected = (newList: number[]) => {
  emit('update:selected-list', newList)
}

const BASE_PER_PAGE = 25
</script>

<template>
  <UiReportsTable
    :items="reports"
    :per-page="BASE_PER_PAGE"
    :loading
    :selected-list="selectedList"
    @click="onClickRow"
    @update:selected-list="changeSelected"
  />
</template>
