<script setup lang="ts">
import { useValidateOrderForm } from '@/composables/orders/use-validate-order-form'

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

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

  fetching.value = true
  await updateOrder()
  fetching.value = false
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
