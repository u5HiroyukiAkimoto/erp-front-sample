<script setup lang="ts">
const inspectionStore = useInspectionStore()
const { constructionFinancialDetail } = storeToRefs(inspectionStore)

const loading = ref(false)

const records = computed(() => {
  return constructionFinancialDetail.value
    ? [constructionFinancialDetail.value]
    : []
})
</script>

<template>
  <UiReportsEditTable :records :loading />
</template>
