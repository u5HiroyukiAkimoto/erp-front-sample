<script setup lang="ts">
import type { ProjectsTableItem } from '@/components/containers/projects/types/table'

const isFetching = ref(false)

const items: ProjectsTableItem[] = [
  {
    id: 1,
    code: 'project-code-1',
    name: 'プロジェクト名1',
    grossProfitMargin: 0,
    operatingProfitMargin: 0,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 2,
    code: 'project-code-1',
    name: 'プロジェクト名1',
    grossProfitMargin: 0,
    operatingProfitMargin: 0,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
  {
    id: 3,
    code: 'project-code-1',
    name: 'プロジェクト名1',
    grossProfitMargin: 0,
    operatingProfitMargin: 0,
    created_at: '2025-06-18T12:15:25',
    updated_at: '2025-06-18T12:15:25',
  },
]
</script>

<template>
  <UiProjectsTable :items :loading="isFetching" />
</template>
