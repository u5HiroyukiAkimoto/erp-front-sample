<script setup lang="ts">
import type { ReportsEditTableItem } from '@/components/containers/reports/edit/types/table'

const dummyItems: ReportsEditTableItem[] = [
  {
    id: 1,
    status: '完成',
    orderId: 'ORD-001',
    projectId: 'PRJ-001',
    name: 'プロジェクトA',
    salesAmount: 1000000,
    subcontractorCost: {
      currentMonth: 200000,
      cumulative: 500000,
      unpaid: 100000,
    },
    materialCost: {
      currentMonth: 150000,
      cumulative: 300000,
      unpaid: 50000,
    },
    profit: 250000,
    remarks: '特になし',
  },
  {
    id: 2,
    status: '未成',
    orderId: 'ORD-002',
    projectId: 'PRJ-002',
    name: 'プロジェクトB',
    salesAmount: 2000000,
    subcontractorCost: {
      currentMonth: 300000,
      cumulative: 800000,
      unpaid: 200000,
    },
    materialCost: {
      currentMonth: 250000,
      cumulative: 600000,
      unpaid: 100000,
    },
    profit: 400000,
    remarks: '進行中',
  },
]

const fetching = ref(false)
</script>

<template>
  <UiReportsEditTable :items="dummyItems" :loading="fetching" />
</template>
