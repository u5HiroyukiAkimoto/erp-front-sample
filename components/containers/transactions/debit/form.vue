<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useValidateDebitForm } from '~/composables/transactions/use-validate-form'
import { useDebitStore } from '~/stores/transactions/debit'
// types
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore
const route = useRoute()

// Piniaストアのセットアップ
const debitStore = useDebitStore()
const { formData, isSubmitting } = storeToRefs(debitStore)

type Props = {
  isEditable: boolean
  isEditMode?: boolean
  debitId?: string
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
  isEditMode: false,
  debitId: undefined,
})
const { isEditable, isEditMode, debitId } = props

// フォームデータの初期値設定とリセット
if (!isEditMode) {
  debitStore.resetForm()
}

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

const onSubmit = async () => {
  const errors = useValidateDebitForm(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  try {
    if (isEditMode && debitId) {
      showError(
        '更新処理はまだ実装されていません。putDebitDataをストアに追加し、ここで呼び出してください。'
      )
    } else {
      await debitStore.postDebitData()
      showSuccess('出金情報を登録しました')
      navigateTo('/transactions')
    }
  } catch (err) {
    const error = err as ApiErrorResponse
    console.error('API Error:', error)
    const errorMessage = error.message || '不明なエラーが発生しました'
    showError(`${errorMessage} エラーコード: ${error.meta}`)
  }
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
