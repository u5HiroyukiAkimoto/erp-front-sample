<script setup lang="ts">
import type { SitesTableItem } from '@/components/containers/sites/types/table'

const isFetching = ref(false)

const items: SitesTableItem[] = [
  {
    id: 1,
    code: 'site-code-1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 'site-code-1',
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiSitesTable :items :loading="isFetching" />
</template>
