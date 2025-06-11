<script setup lang="ts">
import type { ApiErrorResponse } from '@/components/containers/transactions/types/api'

definePageMeta({
  pageIcon: 'mdi-currency-jpy',
  breadcrumbs: [
    {
      title: '入出金管理',
      to: '/transactions',
    },
    {
      title: '入金の新規登録',
      to: '',
    },
  ],
})

const snackbarStore = useSnackbarStore()
const { showSuccess, showError } = snackbarStore

const creditStore = useCreditStore()
const { formData } = storeToRefs(creditStore)
const { resetForm, postCreditData } = creditStore

onMounted(() => {
  resetForm()
})

const isSubmitting = ref(false)
const onSubmit = async () => {
  try {
    isSubmitting.value = true

    // TODO: バリデーション処理 (必要であれば useValidateCreditForm のような composable を作成)
    // const errors = useValidateCreditForm(formData)
    // if (errors.length > 0) {
    //   showError(`必須項目が未入力です: ${errors.join(', ')}`, 5000)
    //   isSubmitting.value = false // return 前に false にする
    //   return
    // }

    await postCreditData()

    showSuccess('入金データを新規登録しました')
    navigateTo('/transactions')
  } catch (err) {
    const error = err as ApiErrorResponse // H3Errorを想定
    console.error('API Error:', error)

    // composables/useApiErrorHandling.ts の handleApiError を利用することも検討
    let errorMessage = '不明なエラーが発生しました'
    let errorCode = ''

    if (error && typeof error === 'object') {
      if ('data' in error && error.data && typeof error.data === 'object') {
        // H3Error の構造を期待 (err.data.message, err.data.meta)
        const errorData = error.data as {
          message?: string
          meta?: string
          code?: string
          statusCode?: number
        } // より具体的な型
        errorMessage = errorData.message || errorMessage
        errorCode = String(
          errorData.meta || errorData.code || errorData.statusCode || ''
        )
      } else if ('message' in error && typeof error.message === 'string') {
        // 通常のErrorオブジェクト (err.message)
        errorMessage = error.message
      }
    }
    showError(
      `${errorMessage}${errorCode ? ' エラーコード: ' + errorCode : ''}`
    )
  } finally {
    isSubmitting.value = false
  }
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

  <v-card class="mb-4">
    <v-card-item>
      <v-card-title class="mb-2">
        <span class="border-l-4 border-primary-dark pl-2 mr-2">
          登録データ詳細
        </span>
        <span class="text-red-500 mr-1 text-sm">
          <font-awesome-icon
            :icon="['fas', 'asterisk']"
            class="text-xs mr-1"
          />は必須項目です
        </span>
      </v-card-title>

      <ContainersTransactionsCreditForm
        v-model="formData"
        :is-editable="true"
        @submit="onSubmit"
      />
    </v-card-item>
  </v-card>

  <div>
    <v-btn color="primaryDark" class="mt-4" to="/transactions">
      <v-icon left class="mr-2">mdi-arrow-left</v-icon>
      一覧へ戻る
    </v-btn>
  </div>
</template>
