<script setup lang="ts">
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
const { showSuccess } = snackbarStore

const creditStore = useCreditStore()
const { formData } = storeToRefs(creditStore)
const { resetForm, postCreditData } = creditStore

const { handleApiError } = useApiErrorHandling()

onMounted(() => {
  resetForm()
})

const isSubmitting = ref(false)
const onSubmit = async () => {
  isSubmitting.value = true
  try {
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
    handleApiError(err, '出金データの登録に失敗しました。')
  }
  isSubmitting.value = false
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
