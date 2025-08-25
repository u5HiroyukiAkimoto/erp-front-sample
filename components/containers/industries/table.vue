<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchIndustryList()
  fetching.value = false
})

const industryStore = useIndustryStore()
const { fetchIndustries } = industryStore
const { industries } = storeToRefs(industryStore)

const fetchIndustryList = async () => {
  try {
    await fetchIndustries()
  } catch (error) {
    handleApiError(error, '建築業種データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiIndustriesTable :items="industries" :loading="fetching" />
</template>
