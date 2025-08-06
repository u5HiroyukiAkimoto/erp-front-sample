<script setup lang="ts">
import type { ReportsData } from '@/components/containers/reports/types/index'
type Props = {
  loading?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  loading: false,
})
const { loading } = toRefs(props)

const reportStore = useReportStore()
const { reports } = storeToRefs(reportStore)

const convertToUiReportsTableItem = computed<ReportsData[]>(() =>
  reports.value.map((item: ReportsData) => {
    return {
      id: item.id,
      departmentId: item.departmentId,
      status: item.status,
      departmentCode: item.departmentCode,
      departmentName: item.departmentName,
      projectId: item.projectId,
      projectName: item.projectName,
      projectCode: item.projectCode,
      orderId: item.orderId,
      orderCode: item.orderCode,
      orderName: item.orderName,
      salesAmount: item.salesAmount,
      subcontractingCostMonthly: item.subcontractingCostMonthly,
      subcontractingCostCumulative: item.subcontractingCostCumulative,
      subcontractingCostUnpaid: item.subcontractingCostUnpaid,
      materialCostMonthly: item.materialCostMonthly,
      materialCostCumulative: item.materialCostCumulative,
      materialCostUnpaid: item.materialCostUnpaid,
      profitMargin: item.profitMargin,
      recordingDate: item.recordingDate,
      remarks: item.remarks,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
      deletedAt: item.deletedAt,
    }
  })
)

const router = useRouter()
const onClickRow = (id: string, month: string, date: string) => {
  router.push(`/reports/${id}/${month}/${date}`)
}

const BASE_PER_PAGE = 25
</script>

<template>
  <UiReportsTable
    :items="convertToUiReportsTableItem"
    :per-page="BASE_PER_PAGE"
    :loading
    @click="onClickRow"
  />
</template>
