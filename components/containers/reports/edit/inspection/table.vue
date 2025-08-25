<script setup lang="ts">
const reportEditStore = useReportEditStore()
const { sourceRecords } = storeToRefs(reportEditStore)

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

const records = computed(() => {
  return sourceRecords.value.length > 0 ? sourceRecords.value : []
})
</script>

<template>
  <UiReportsEditTable :records :loading />
</template>
