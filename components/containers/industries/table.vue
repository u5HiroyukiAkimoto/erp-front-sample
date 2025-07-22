<script setup lang="ts">
import type { IndustriesTableItem } from '@/components/containers/industries/types/table'

const isFetching = ref(false)

const items: IndustriesTableItem[] = [
  {
    id: 1,
    code: '11111',
    name: '建設業種名1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: '11111',
    name: '建設業種名1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 3,
    code: '11111',
    name: '建設業種名1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiIndustriesTable :items :loading="isFetching" />
</template>
