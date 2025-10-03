<script lang="ts" setup>
const reportStore = useReportStore()
const { salesTotal, outsourcingTotals, materialTotals } =
  storeToRefs(reportStore)
</script>

<template>
  <UiReportsResult
    :sales-total="salesTotal"
    :outsourcing-total="outsourcingTotals"
    :material-total="materialTotals"
  />
</template>
