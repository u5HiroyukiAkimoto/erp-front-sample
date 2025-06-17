<script setup lang="ts">
import { useValidateDebitForm } from '~/composables/transactions/use-validate-debit-form'

const snackbarStore = useSnackbarStore()
const { showError } = snackbarStore
const route = useRoute()

const debitStore = useDebitStore()
const { formData } = storeToRefs(debitStore)

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

type Emit = {
  submit: []
  delete: []
}
const emit = defineEmits<Emit>()

const { validate } = useValidateDebitForm()

const onSubmit = async () => {
  const errors = validate(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  emit('submit')
}

const onClickToEditPage = () => {
  if (route.params.id && typeof route.params.id === 'string') {
    navigateTo(`/transactions/debit/${route.params.id}/edit`)
  } else {
    showError('編集ページのIDが見つかりません。')
  }
}
const onClickDelete = () => {
  emit('delete')
}
const router = useRouter()
const onCancel = () => {
  router.go(-1)
}
</script>

<template>
  <UiTransactionsDebitForm
    v-if="isEditable"
    v-model="formData"
    @submit="onSubmit"
    @cancel="onCancel"
  />

  <UiTransactionsDebitReadonly
    v-else
    v-model="formData"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
