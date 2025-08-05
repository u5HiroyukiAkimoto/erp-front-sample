<script setup lang="ts">
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

type Props = {
  records: ConstructionFinancialData[]
  loading?: boolean
}

defineProps<Props>()
</script>

<template>
  <UiReportsEditTable :records :loading />
</template>
