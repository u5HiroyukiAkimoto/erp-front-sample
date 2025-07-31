<script setup lang="ts">
import type { ReportsEditData } from '@/stores/reports/edit/types'

// export type ReportsEditData = {
//   id: string
//   departmentId: number
//   status: ConstructionStatus // FIXME: テーブル設計にはない値なので同判断するか確認
//   departmentCode: string
//   departmentName: string
//   projectId: number
//   projectName: string
//   projectCode: string
//   orderId: number
//   orderCode: string
//   orderName: string
//   salesAmount: number
//   subcontractingCostMonthly: number
//   subcontractingCostCumulative: number
//   subcontractingCostUnpaid: number
//   materialCostMonthly: number
//   materialCostCumulative: number
//   materialCostUnpaid: number
//   profitMargin: number
//   recordingDate: string
//   remarks: string
//   createdAt: string
//   updatedAt: string
//   deletedAt: string | null
// }

const dummyItems: ReportsEditData[] = [
  {
    id: '1',
    departmentId: 1,
    status: '完成',
    departmentCode: 'D001',
    departmentName: 'Sales',
    projectId: 101,
    projectName: 'Project Alpha',
    projectCode: 'P001',
    orderId: 1001,
    orderCode: 'O001',
    orderName: 'Order One',
    salesAmount: 100000,
    subcontractingCostMonthly: 20000,
    subcontractingCostCumulative: 50000,
    subcontractingCostUnpaid: 10000,
    materialCostMonthly: 15000,
    materialCostCumulative: 30000,
    materialCostUnpaid: 5000,
    profitMargin: 0.3,
    recordingDate: '2023-10-01',
    remarks: 'Initial entry',
    createdAt: '2023-10-01T12:00:00Z',
    updatedAt: '2023-10-01T12:00:00Z',
    deletedAt: null,
  },
  {
    id: '2',
    departmentId: 2,
    status: '未成',
    departmentCode: 'D002',
    departmentName: 'Marketing',
    projectId: 102,
    projectName: 'Project Beta',
    projectCode: 'P002',
    orderId: 1002,
    orderCode: 'O002',
    orderName: 'Order Two',
    salesAmount: 200000,
    subcontractingCostMonthly: 30000,
    subcontractingCostCumulative: 70000,
    subcontractingCostUnpaid: 15000,
    materialCostMonthly: 25000,
    materialCostCumulative: 60000,
    materialCostUnpaid: 10000,
    profitMargin: 0.25,
    recordingDate: '2023-10-02',
    remarks: 'Follow-up entry',
    createdAt: '2023-10-02T12:00:00Z',
    updatedAt: '2023-10-02T12:00:00Z',
    deletedAt: null,
  },
]

const fetching = ref(false)
</script>

<template>
  <UiReportsEditTable :items="dummyItems" :loading="fetching" />
</template>
