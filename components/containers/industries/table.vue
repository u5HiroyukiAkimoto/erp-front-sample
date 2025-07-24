<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()
const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchIndustrieList()
  fetching.value = false
})

const industrieStore = useIndustrieStore()
const { fetchIndustries } = industrieStore
const { industries } = storeToRefs(industrieStore)

const fetchIndustrieList = async () => {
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
