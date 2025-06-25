<script setup lang="ts">
import { useValidateOrderForm } from '@/composables/orders/use-validate-order-form'

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)
const { getOrderById, resetOrder, postOrder, putOrder } = orderEditStore

const { handleApiError } = useApiErrorHandling()

const route = useRoute()
const id = Number(route.params.id)
const isNewPage = computed(() => route.name === 'orders-new')

onMounted(async () => {
  isFetching.value = true
  try {
    resetOrder()

    const promises = [fetchProjectList(), fetchSiteList()]
    if (!isNewPage.value) {
      promises.push(fetchOrderById())
    }

    await Promise.all(promises)
  } finally {
    isFetching.value = false
  }
})

const isFetching = defineModel<boolean>({
  default: false,
})

const fetchOrderById = async () => {
  try {
    await getOrderById(id)
  } catch (err) {
    handleApiError(err, '物件/オーダーデータの取得に失敗しました。')
  }
}

const projectStore = useProjectStore()
const { fetchProjects } = projectStore
const { projects } = storeToRefs(projectStore)
const projectOptions = computed(() => {
  return projects.value.map((project) => ({
    title: project.name,
    value: project.id,
  }))
})
const fetchProjectList = async () => {
  try {
    await fetchProjects()
  } catch (err) {
    handleApiError(err, 'プロジェクトの取得に失敗しました。')
  }
}

const siteStore = useSiteStore()
const { fetchSites } = siteStore
const { sites } = storeToRefs(siteStore)
const siteOptions = computed(() => {
  return sites.value.map((site) => ({
    title: site.code,
    value: site.id,
  }))
})
const fetchSiteList = async () => {
  try {
    await fetchSites()
  } catch (err) {
    handleApiError(err, 'サイトの取得に失敗しました。')
  }
}

const updateOrder = async () => {
  try {
    if (isNewPage.value) {
      await postOrder()
      navigateTo({ name: 'orders' })
      showSuccess('オーダーを新規登録しました')
      return
    }

    await putOrder(id)
    navigateTo({ name: 'orders-id', params: { id } })
    showSuccess('オーダーを更新しました')
  } catch (err) {
    handleApiError(err, 'オーダーの保存に失敗しました。')
  }
}

const { validate } = useValidateOrderForm()
const onSubmit = async () => {
  const errors = validate(order)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  isFetching.value = true
  await updateOrder()
  isFetching.value = false
}

const onClickCancel = () => {
  if (isNewPage.value) {
    navigateTo({ name: 'orders' })
    return
  }
  navigateTo({ name: 'orders-id', params: { id } })
}
</script>

<template>
  <UiLoading :is-fetching />
  <UiOrdersEditForm
    v-model="order"
    :projects="projectOptions"
    :sites="siteOptions"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
