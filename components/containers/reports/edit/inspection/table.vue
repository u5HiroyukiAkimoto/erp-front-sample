<script setup lang="ts">

const reportEditStore = useReportEditStore()
const { pendingRecords } = storeToRefs(reportEditStore)

const loading = defineModel('loading', {
  type: Boolean,
  default: false,
})

const records = computed(() => {
  return pendingRecords.value.length > 0 ? pendingRecords.value : []
})
</script>

<template>
  <UiReportsEditTable :records :loading />
</template>
