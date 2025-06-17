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
}
const onClickDelete = () => {
  emit('delete')
}
</script>

<template>
  <UiTransactionsCreditForm
    v-if="isEditable"
    v-model="formData"
    @submit="onSubmit"
  />

  <UiTransactionsCreditReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
