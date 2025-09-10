<script setup lang="ts">
import {
  initialCostFormData,
  initialOutsourcingFormData,
} from '@/stores/forecast/'
import { initialMaterialFormData } from '@/stores/forecast/material'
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
const forecastMaterialStore = useForecastMaterialStore()
const { fetchForecastsCost, fetchForecastsOutsourcing } = forecastStore
const { fetchForecastsMaterial } = forecastMaterialStore

const fetching = ref(true)

onMounted(async () => {
  await fetchForecastList()
})

const fetchForecastList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query
    await Promise.all([
      fetchForecastsCost(query),
      fetchForecastsMaterial(query),
      fetchForecastsOutsourcing(query),
    ])
  } catch (err) {
    handleApiError(err, '原価予測の取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const isSearch = computed(() => {
  const { costs, outsourcings } = forecastStore
  const { materials } = forecastMaterialStore
  // costs の id が 0 のままなら初期値
  return (
    costs.id !== initialCostFormData.id ||
    materials.id !== initialMaterialFormData.id ||
    outsourcings.id !== initialOutsourcingFormData.id
  )
})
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
        <v-alert
          v-if="!isSearch"
          text="該当する対象年月と部署名で検索してください。"
          type="warning"
          variant="tonal"
        />
      </div>

      <div class="mb-4">
        <ContainersForecastForm v-if="isSearch" v-model="fetching" />
      </div>
    </v-card-item>
  </v-card>
</template>
