<script setup lang="ts">
import { initialMaterialFormData } from '@/stores/forecast/material'
definePageMeta({
  pageIcon: 'mdi-order-bool-descending-variant',
  breadcrumbs: [
    {
      title: '当月原価予測',
      to: '/forecast',
    },
    {
      title: '原材料情報登録',
      to: '/forecast/materials',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const forecastMaterialStore = useForecastMaterialStore()
const { fetchForecastsMaterial } = forecastMaterialStore

const fetching = ref(true)

onMounted(async () => {
  await fetchForecastList()
})

const fetchForecastList = async () => {
  fetching.value = true
  try {
    const query = router.currentRoute.value.query
    await fetchForecastsMaterial(query)
  } catch (err) {
    handleApiError(err, '原価予測の原材料データ取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const isSearch = computed(() => {
  const { materials } = forecastMaterialStore
  // materials の id が 0 のままなら初期値
  return materials.id !== initialMaterialFormData.id
})
</script>

<template>
  <UiLoading :is-fetching="fetching" />
  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          原材料情報登録
        </span>
      </v-card-title>

      <div class="mb-4">
        <ContainersForecastMaterialsSearch v-model="fetching" />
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
        <ContainersForecastMaterialsForm v-if="isSearch" v-model="fetching" />
      </div>
    </v-card-item>
  </v-card>
</template>
