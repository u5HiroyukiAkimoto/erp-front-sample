<script setup lang="ts">
import type { SuppliersTableItem } from '@/components/containers/suppliers/types/table'

const isFetching = ref(false)

const items: SuppliersTableItem[] = [
  {
    id: 1,
    code: 11111,
    name: '取引先名1',
    qualified_business_number: '1234567890',
    cost_type: '材料費',
    monthly_debit_day: 1,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 11111,
    name: '取引先名1',
    qualified_business_number: '1234567890',
    cost_type: '材料費',
    monthly_debit_day: 1,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiSuppliersTable :items :loading="isFetching" />
</template>
