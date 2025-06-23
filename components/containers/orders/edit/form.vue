<script setup lang="ts">
const snackbarStore = useSnackbarStore()
const { showSuccess } = snackbarStore

const orderEditStore = useOrderEditStore()
const { order } = storeToRefs(orderEditStore)
const { resetOrder, postOrder, putOrder } = orderEditStore

const { handleApiError } = useApiErrorHandling()

const fetching = defineModel<boolean>({
  default: false,
})

onMounted(async () => {
  resetOrder()
})

const route = useRoute()
const id = Number(route.params.id)

const isNewPage = computed(() => route.name === 'orders-new')
const onSubmit = async () => {
  fetching.value = true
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
  } finally {
    fetching.value = false
  }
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
  <UiOrdersEditForm
    v-model="order"
    @submit="onSubmit"
    @cancel="onClickCancel"
  />
</template>
