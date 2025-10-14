<script setup lang="ts">
import {
  initialCostFormData,
  initialOutsourcingFormData,
} from '@/stores/forecast/'
import { initialMaterialFormData } from '~/stores/materials'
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
const materialStore = useMaterialStore()
const {
  fetchForecastsCost,
  fetchForecastsOutsourcing,
  fetchForecastsAdjustment,
  resetForecastCost,
  resetForecastsOutsourcing,
  resetForecastsAdjustment,
} = forecastStore
const { fetchMaterials } = materialStore

const fetching = ref(true)

onMounted(async () => {
  await fetchForecastList()
})

const fetchForecastList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query

    if (Object.keys(query).length === 0) {
      resetForecastCost()
      resetForecastsOutsourcing()
      resetForecastsAdjustment()
    } else {
      await Promise.all([
        fetchForecastsCost(query),
        fetchForecastsOutsourcing(query),
        fetchForecastsAdjustment(query),
        fetchMaterials(query),
      ])
    }
  } catch (err) {
    handleApiError(err, '原価予測の取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const isSearch = computed(() => {
  const { costs, outsourcings } = forecastStore
  const { materials } = materialStore

  return (
    costs.id !== initialCostFormData.id &&
    outsourcings.id !== initialOutsourcingFormData.id &&
    materials.id !== initialMaterialFormData.id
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
          text="該当する対象年月と拠点名で検索してください。"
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
