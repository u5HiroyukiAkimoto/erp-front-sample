<script setup lang="ts">
import { useValidateCreditForm } from '~/composables/transactions/use-validate-credit-form'

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = toRefs(props)

type Emit = {
  submit: []
  delete: []
}
const emit = defineEmits<Emit>()

const creditStore = useCreditStore()
const { formData } = storeToRefs(creditStore)
const { updateConstructionName, resetForm } = creditStore

const orderStore = useOrderStore()
const { orders } = storeToRefs(orderStore)

type Order = {
  value: number
  title: string
}
const ordersList = computed<Order[]>(() => {
  return orders.value.map((order) => ({
    value: order.id,
    title: `${order.id}: (${order.projectName})`,
  }))
})

watch(
  () => formData.value.orderId,
  (newOrderId) => {
    const selectedOrder = orders.value.find((order) => order.id === newOrderId)

    if (!selectedOrder) return
    updateConstructionName(selectedOrder.projectName)
  }
)

const { showError } = useSnackbarStore()

const { validate } = useValidateCreditForm()

const onSubmit = async () => {
  const errors = validate(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  emit('submit')
}

const route = useRoute()
const onClickToEditPage = () => {
  navigateTo(`/transactions/credit/${route.params.id}/edit`)
  resetForm()
}
const onClickDelete = () => {
  emit('delete')
  resetForm()
}
const router = useRouter()
const onCancel = () => {
  router.go(-1)
  resetForm()
}
</script>

<template>
  <UiTransactionsCreditForm
    v-if="isEditable"
    v-model="formData"
    :orders="ordersList"
    @submit="onSubmit"
    @cancel="onCancel"
  />

  <UiTransactionsCreditReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
