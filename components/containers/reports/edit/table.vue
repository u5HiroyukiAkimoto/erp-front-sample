<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { report } = storeToRefs(reportEditStore)

const fetching = ref(false)
// MEMO: tableで表現するためオブジェクトを配列にする
const reportItems = computed(() => [report.value])
</script>

<template>
  <UiReportsEditTable :items="reportItems" :loading="fetching" />
</template>
