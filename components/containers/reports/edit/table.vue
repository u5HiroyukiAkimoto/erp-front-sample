<script setup lang="ts">
import type { ConstructionFinancialData } from '@/stores/reports/edit/types'

type Props = {
  records: ConstructionFinancialData[]
}

const { records } = defineProps<Props>()

const loading = ref(false)
</script>

<template>
  <UiReportsEditTable :records="records" :loading="loading" />
</template>
