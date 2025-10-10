<script setup lang="ts">
const { handleApiError } = useApiErrorHandling()

const fetching = ref(false)

onMounted(async () => {
  fetching.value = true
  await fetchLocationList()
  fetching.value = false
})

const locationStore = useLocationStore()
const { fetchLocations } = locationStore
const { locations } = storeToRefs(locationStore)

const fetchLocationList = async () => {
  try {
    await fetchLocations()
  } catch (error) {
    handleApiError(error, '拠点データの取得に失敗しました。')
  }
}
</script>

<template>
  <UiLocationsTable :items="locations" :loading="fetching" />
</template>
