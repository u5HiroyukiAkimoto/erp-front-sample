<script setup lang="ts">
import { useValidateDebitForm } from '~/composables/transactions/use-validate-form'
// types
import type { TransactionDebitFormData } from '@/components/containers/transactions/types'
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

type Props = {
  isEditable: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isEditable: true,
})
const { isEditable } = props

// フォームデータの初期値
const formData = ref<TransactionDebitFormData>({
  orderNumber: '123231',
  orderId: 'order123',
  subjectName: '未成工事受入金',
  constructionName: '〇〇工事',
  payeeName: '株式会社サンプル',
  amountExTax: '1000000',
  amountIncTax: '1100000',
  taxRate: '10%',
  paymentDueDate: '2023-11-30',
  paymentMethod: ['現金振込'],
  paymentRatio: 10,
  siteData: 20,
  remarks: '特記事項など',
})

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
  }
)

const isSubmitting = ref(false)
type DebitRecord = {}
const postDebitData = async () => {
  try {
    isSubmitting.value = true

    // APIへの送信処理
    const runtimeConfig = useRuntimeConfig()
    const { error } = await useFetch<DebitRecord, ApiErrorResponse>('/debits', {
      method: 'POST',
      baseURL: runtimeConfig.public.config.baseURL,
      body: formData.value,
    })

    if (error.value) {
      // エラー時
      throw new Error(
        `${error.value.message} (エラーコード: ${error.value.meta})`
      )
    }
    showSuccess('出金情報を登録しました')
    navigateTo('/transactions')
  } catch (error) {
    console.error(error)
    showError('登録に失敗しました')
  } finally {
    isSubmitting.value = false
  }
}

const onSubmit = async () => {
  const errors = useValidateDebitForm(formData)
  if (errors.length > 0) {
    showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    return
  }

  await postDebitData()
}

const onClickCancel = () => {
  // キャンセル時の処理
  navigateTo('/transactions')
}
const route = useRoute()
const onClickToEditPage = () => {
  // 編集ページへ遷移
  navigateTo(`/transactions/debit/${route.params.id}/edit`)
}
const onClickDelete = () => {
  // 削除処理の実装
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
