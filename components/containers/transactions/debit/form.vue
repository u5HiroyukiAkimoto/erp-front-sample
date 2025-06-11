<script setup lang="ts">
import { useValidateDebitForm } from '~/composables/transactions/use-validate-form'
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

// watch処理をコンポーネントに移動
watch(
  () => formData.value.paymentMethod,
  (newVal) => {
    if (!newVal.includes('手形') && !newVal.includes('でんさい')) {
      formData.value.siteData = 0
      formData.value.paymentRatio = 0
    }
    if (!newVal.includes('手形')) {
      formData.value.paymentDueDate = ''
    }
  },
  { deep: true }
)

const isSubmitting = ref(false)
const onSubmit = async () => {
  const errors = useValidateDebitForm(formData)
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
  <v-overlay
    v-model="isSubmitting"
    class="align-center justify-center"
    persistent
    scrim="blue-grey-darken-1"
  >
    <v-progress-circular :size="50" color="primaryDark" indeterminate />
  </v-overlay>

  <UiTransactionsDebitForm
    v-model="formData"
    :is-editable="isEditable"
    @submit="onSubmit"
    @cancel="onClickCancel"
    @to-edit-page="onClickToEditPage"
    @delete="onClickDelete"
  />
</template>
