<script setup lang="ts">
import { initialMaterialFormData } from '~/stores/materials'
definePageMeta({
  pageIcon: 'mdi-database-import',
  breadcrumbs: [
    {
      title: '原材料情報登録',
      to: '/materials',
    },
  ],
})

const { handleApiError } = useApiErrorHandling()
const router = useRouter()

const materialStore = useMaterialStore()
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
      materialStore.materials = { ...initialMaterialFormData }
    } else {
      await fetchMaterials(query)
    }
  } catch (err) {
    handleApiError(err, '原材料情報取得に失敗しました。')
  } finally {
    fetching.value = false
  }
}

const isSearch = computed(() => {
  const { materials } = materialStore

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
        <ContainersMaterialsSearch v-model="fetching" />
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
        <ContainersMaterialsForm v-if="isSearch" v-model="fetching" />
      </div>
    </v-card-item>
  </v-card>
</template>
