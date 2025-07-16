<script setup lang="ts">
import type { EngineersTableItem } from '@/components/containers/engineers/types/table'

const isFetching = ref(false)

const items: EngineersTableItem[] = [
  {
    id: 1,
    code: 11111,
    name: '技術者XXXX',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 11111,
    name: '技術者XXXX',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 3,
    code: 11111,
    name: '技術者XXXX',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiEngineersTable :items :loading="isFetching" />
</template>
