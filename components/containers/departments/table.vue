<script setup lang="ts">
import type { DepartmentsTableItem } from '@/components/containers/departments/types/table'

const isFetching = ref(false)

const items: DepartmentsTableItem[] = [
  {
    id: 1,
    code: 11111,
    name: '部門名1',
    abbreviation: '略称1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 11111,
    name: '部門名1',
    abbreviation: '略称1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 3,
    code: 11111,
    name: '部門名1',
    abbreviation: '略称1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiDepartmentsTable :items :loading="isFetching" />
</template>
