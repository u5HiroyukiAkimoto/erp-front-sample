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
}
const emit = defineEmits<Emit>()

const { validate } = useValidateDebitForm(formData)

const onSubmit = async () => {
  const errors = validate()
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  emit('submit')
}

const onClickCancel = () => {
  navigateTo('/transactions')
}

const onClickToEditPage = () => {
  if (route.params.id && typeof route.params.id === 'string') {
    navigateTo(`/transactions/debit/${route.params.id}/edit`)
  } else {
    showError('編集ページのIDが見つかりません。')
  }
}
const onClickDelete = () => {
  showError('削除機能はまだ実装されていません')
}
</script>

<template>
  <UiTransactionsDebitForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
