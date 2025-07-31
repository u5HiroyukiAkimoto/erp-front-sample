<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { report } = storeToRefs(reportEditStore)

const fetching = ref(false)
</script>

<template>
  <UiReportsEditTable :items="report" :loading="fetching" />
</template>
