<script setup lang="ts">
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '当月原価予測',
      to: '/forecast',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const forecastStore = useForecastStore()
const {
  fetchForecastCosts,
  fetchForecastsMaterial,
  fetchForecastsOutsourcing,
} = forecastStore

const fetching = ref(false)

onMounted(async () => {
  await fetchForecastList()
})

const fetchForecastList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query
    await Promise.all([
      fetchForecastCosts(query),
      fetchForecastsMaterial(query),
      fetchForecastsOutsourcing(query),
    ])
  } catch (err) {
    handleApiError(err, '原価予測の取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}
</script>

<template>
  <UiLoading :is-fetching="fetching" />
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          仕掛工事高及び完成工事原価連絡表
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersForecastSearch v-model="fetching" />
      </div>

      <div class="mb-4">
        <ContainersForecastForm v-model="fetching" />
      </div>
    </v-card-item>
  </v-card>
</template>
